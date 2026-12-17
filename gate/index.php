<?php
/* business.deima.travel · the lock in front of the partner site.
   Every request comes here (.htaccess). Signed-in visitors get the site's files from a folder the web cannot
   reach directly; everyone else gets the lock screen. Codes and passes live in Deima One (migrate_52):
   partners sign in with e-mail + partner code (no time limit); guests ask for a 24-hour pass, staff approve it,
   and the code e-mailed to them opens the site for 24 hours from the first sign-in.
   Settings (keys, folders) are in ~/b2b-config.php, outside the web folder and outside git. */
declare(strict_types=1);
$C = require dirname(__DIR__) . '/b2b-config.php';
/* Fallback for the code mailer: at most once a minute, after this page has been sent to the visitor,
   e-mail any waiting codes (cron does the same every 2 minutes; this keeps codes moving if cron stops). */
register_shutdown_function(function () {
  $lock = dirname(__DIR__) . '/b2b-gate/.mail-run';
  if (@filemtime($lock) > time() - 60) return;
  @touch($lock);
  if (function_exists('litespeed_finish_request')) litespeed_finish_request(); elseif (function_exists('fastcgi_finish_request')) fastcgi_finish_request();
  if (!defined('B2B_INLINE')) define('B2B_INLINE', 1);
  $m = dirname(__DIR__) . '/b2b-gate/mailer.php';
  if (is_file($m)) { try { require $m; } catch (\Throwable $e) { @file_put_contents(dirname(__DIR__) . '/logs/b2b-mailer.log', date('c') . ' gate run failed: ' . $e->getMessage() . "\n", FILE_APPEND); } }
});
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');

const COOKIE = 'dtb';
const RECHECK = 600; // ask Deima One again every 10 minutes whether access is still on

function b64u(string $s): string { return rtrim(strtr(base64_encode($s), '+/', '-_'), '='); }
function ub64(string $s): string { return (string) base64_decode(strtr($s, '-_', '+/')); }

function rpc(string $fn, array $args) {
  global $C;
  $ch = curl_init(rtrim($C['sb'], '/') . '/rest/v1/rpc/' . $fn);
  curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 12,
    CURLOPT_HTTPHEADER => ['apikey: ' . $C['key'], 'Content-Type: application/json'],
    CURLOPT_POSTFIELDS => json_encode($args)]);
  $out = curl_exec($ch); $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch);
  if ($out === false) return ['_err' => 'network'];
  $j = json_decode($out, true);
  if ($code >= 300) return ['_err' => is_array($j) && isset($j['message']) ? $j['message'] : 'error'];
  return $j;
}

function codeHash(string $code): string {
  global $C;
  return hash_hmac('sha256', strtoupper(preg_replace('/[^A-Za-z0-9]/', '', $code)), $C['pepper']);
}

function setPass(array $p): void {
  global $C;
  $body = b64u(json_encode($p));
  $sig = b64u(hash_hmac('sha256', $body, $C['hmac'], true));
  $life = $p['k'] === 'guest' ? max(60, (int) $p['e'] - time()) : 60 * 60 * 24 * 60;
  setcookie(COOKIE, $body . '.' . $sig, ['expires' => time() + $life, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']);
}
function clearPass(): void { setcookie(COOKIE, '', ['expires' => time() - 3600, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']); }

/* the visitor's pass, or null. Re-asks Deima One every 10 minutes so a switched-off partner is locked out soon. */
function pass(): ?array {
  global $C;
  $raw = $_COOKIE[COOKIE] ?? '';
  if (!preg_match('/^([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]+)$/', $raw, $m)) return null;
  if (!hash_equals(b64u(hash_hmac('sha256', $m[1], $C['hmac'], true)), $m[2])) return null;
  $p = json_decode(ub64($m[1]), true);
  if (!is_array($p) || empty($p['i'])) return null;
  if ($p['k'] === 'guest' && (int) $p['e'] <= time()) return null;
  if (time() - (int) ($p['c'] ?? 0) > RECHECK) {
    $ok = rpc('b2b_srv_check', ['s' => $C['srv'], 'p_id' => $p['i'], 'p_hash' => $p['h']]);
    if ($ok === false) { clearPass(); return null; }
    if ($ok === true) { $p['c'] = time(); setPass($p); }
    // network trouble: keep the visitor in until the next check
  }
  return $p;
}

function json(array $a, int $code = 200): void { http_response_code($code); header('Content-Type: application/json; charset=utf-8'); header('Cache-Control: no-store'); echo json_encode($a); exit; }

$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$path = '/' . ltrim(rawurldecode($path), '/');

/* Search engines may list the front page (the lock screen with the company introduction); everything behind it needs a code. */
if ($path === '/robots.txt') { header('Content-Type: text/plain'); echo "User-agent: *\nAllow: /\$\nDisallow: /_gate/\nSitemap: https://business.deima.travel/sitemap.xml\n"; exit; }
if ($path === '/sitemap.xml') { header('Content-Type: application/xml'); echo '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://business.deima.travel/</loc></url></urlset>'; exit; }
if ($path === '/og.jpg') { $f = realpath($C['site'] . '/img/og.jpg'); if ($f) { header('Content-Type: image/jpeg'); header('Cache-Control: public, max-age=86400'); readfile($f); } else http_response_code(404); exit; }

/* ---------- lock screen actions ---------- */
if ($path === '/_gate/login' && $_SERVER['REQUEST_METHOD'] === 'POST') {
  $em = strtolower(trim((string) ($_POST['email'] ?? ''))); $code = (string) ($_POST['code'] ?? '');
  if (!filter_var($em, FILTER_VALIDATE_EMAIL) || strlen(preg_replace('/[^A-Za-z0-9]/', '', $code)) < 6) json(['ok' => false, 'why' => 'form']);
  $h = codeHash($code);
  $r = rpc('b2b_srv_login', ['s' => $C['srv'], 'p_email' => $em, 'p_hash' => $h]);
  if (!is_array($r) || isset($r['_err'])) json(['ok' => false, 'why' => 'down']);
  if (empty($r['ok'])) json(['ok' => false, 'why' => $r['why'] ?? 'wrong']);
  $p = ['i' => $r['id'], 'k' => $r['kind'], 'h' => $h, 'e' => (int) ($r['exp'] ?? 0), 'n' => (string) $r['name'], 'c' => time()];
  setPass($p);
  json(['ok' => true, 'kind' => $r['kind'], 'exp' => $p['e']]);
}
if ($path === '/_gate/request' && $_SERVER['REQUEST_METHOD'] === 'POST') {
  if (!empty($_POST['website2'])) json(['ok' => true, 'r' => 'sent']); // form trap for robots
  $r = rpc('b2b_request', ['p' => ['name' => (string) ($_POST['name'] ?? ''), 'company' => (string) ($_POST['company'] ?? ''),
    'email' => (string) ($_POST['email'] ?? ''), 'country' => (string) ($_POST['country'] ?? ''), 'web' => (string) ($_POST['web'] ?? '')]]);
  if (is_array($r) && isset($r['_err'])) json(['ok' => false, 'why' => $r['_err'] === 'network' ? 'down' : 'form']);
  json(['ok' => true, 'r' => is_string($r) ? $r : 'sent']);
}
if ($path === '/_gate/out') { clearPass(); header('Location: /' . (isset($_GET['expired']) ? '?expired=1' : ''), true, 302); exit; }

/* ---------- the partner site ---------- */
$p = pass();
if (!$p) {
  $isPage = $path === '/' || preg_match('/\.html?$/', $path);
  if (!$isPage) { http_response_code(401); header('Content-Type: text/plain'); header('Cache-Control: no-store'); echo 'Sign in at https://business.deima.travel/'; exit; }
  header('Content-Type: text/html; charset=utf-8'); header('Cache-Control: no-store');
  if ($path !== '/') header('X-Robots-Tag: noindex');
  readfile(__DIR__ . '/lock.html'); exit;
}

$root = realpath($C['site']);
$file = $path === '/' ? '/index.html' : $path;
$real = realpath($root . $file);
if ($real !== false && is_dir($real)) $real = realpath($real . '/index.html');
if ($real === false || strncmp($real, $root . DIRECTORY_SEPARATOR, strlen($root) + 1) !== 0 || !is_file($real) || preg_match('#/\.|\.(php|md|py|sh)$#i', $real)) {
  http_response_code(404); header('Content-Type: text/plain'); echo 'Not found'; exit;
}
$types = ['html' => 'text/html; charset=utf-8', 'css' => 'text/css; charset=utf-8', 'js' => 'text/javascript; charset=utf-8', 'json' => 'application/json',
  'png' => 'image/png', 'jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'webp' => 'image/webp', 'gif' => 'image/gif', 'svg' => 'image/svg+xml',
  'ico' => 'image/x-icon', 'woff' => 'font/woff', 'woff2' => 'font/woff2', 'pdf' => 'application/pdf', 'zip' => 'application/zip',
  'mp4' => 'video/mp4', 'webm' => 'video/webm', 'txt' => 'text/plain; charset=utf-8', 'webmanifest' => 'application/manifest+json'];
$ext = strtolower(pathinfo($real, PATHINFO_EXTENSION));
header('Content-Type: ' . ($types[$ext] ?? 'application/octet-stream'));
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: private, max-age=' . ($ext === 'html' ? 0 : 3600));

if ($ext === 'html') {
  $html = file_get_contents($real);
  $bar = $p['k'] === 'guest' ? str_replace('__EXP__', (string) (int) $p['e'], file_get_contents(__DIR__ . '/bar.html')) : file_get_contents(__DIR__ . '/partnerbar.html');
  $html = preg_replace('#</body>#i', $bar . '</body>', $html, 1);
  echo $html; exit;
}
$size = filesize($real);
header('Content-Length: ' . $size);
if ($ext === 'zip') header('Content-Disposition: attachment; filename="' . basename($real) . '"');
readfile($real);
