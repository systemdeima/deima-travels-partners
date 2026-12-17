<?php
/* business.deima.travel · sends partner codes and 24-hour pass codes.
   Started by cron every 2 minutes (php ~/b2b-gate/mailer.php, CLI or CGI php) and, as a fallback,
   by the gate after it has served a page (see index.php), so codes still go out if cron stops.
   Asks Deima One which codes are waiting (staff approved a pass, gave a pass, added a partner or asked
   for a new code), makes a fresh code, e-mails it from partners@deima.travel and stores only its hash.
   Every run reports to Deima One (b2b_cfg 'mailer_last'), so problems show without the hosting panel. */
declare(strict_types=1);
if (PHP_SAPI !== 'cli' && isset($_SERVER['REQUEST_METHOD']) && !defined('B2B_INLINE')) { http_response_code(404); exit; }
$GLOBALS['MC'] = require dirname(__DIR__) . '/b2b-config.php';

function m_log(string $msg): void {
  @file_put_contents(dirname(__DIR__) . '/logs/b2b-mailer.log', date('c') . ' ' . $msg . "\n", FILE_APPEND);
}
function m_rpc(string $fn, array $args) {
  global $MC;
  $ch = curl_init(rtrim($MC['sb'], '/') . '/rest/v1/rpc/' . $fn);
  curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 20,
    CURLOPT_HTTPHEADER => ['apikey: ' . $MC['key'], 'Content-Type: application/json'], CURLOPT_POSTFIELDS => json_encode($args)]);
  $out = curl_exec($ch); $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch);
  if ($out === false || $code >= 300) { m_log("$fn failed ($code) " . substr((string) $out, 0, 200)); return null; }
  return json_decode($out, true);
}
function m_ping(string $note): void { global $MC; m_rpc('b2b_srv_ping', ['s' => $MC['srv'], 'p_note' => $note]); }
function m_newCode(): string { $a = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; $s = ''; for ($i = 0; $i < 8; $i++) $s .= $a[random_int(0, strlen($a) - 1)]; return $s; }
function m_codeHash(string $code): string { global $MC; return hash_hmac('sha256', strtoupper($code), $MC['pepper']); }

function b2b_send_waiting(string $how): void {
  global $MC;
  $jobs = m_rpc('b2b_srv_jobs', ['s' => $MC['srv']]);
  if (!is_array($jobs)) { m_ping("$how · php " . PHP_SAPI . ' · could not read the waiting list'); return; }
  $sent = 0; $fail = 0; $notes = [];
  foreach ($jobs as $j) {
    $code = m_newCode();
    $name = trim((string) $j['name']) !== '' ? trim((string) $j['name']) : 'there';
    $pretty = substr($code, 0, 4) . '-' . substr($code, 4);
    if ($j['kind'] === 'guest') {
      $subject = 'Your 24-hour pass to the Deima Travels partner site';
      $body = "Hello $name,\n\nThank you for your interest in Deima Travels. Your 24-hour guest pass is ready.\n\n"
        . "  Site:   https://business.deima.travel/\n  E-mail: {$j['email']}\n  Code:   $pretty\n\n"
        . "The 24 hours start when you first sign in. When they end, you can ask for a new pass on the same page.\n\n"
        . "Would you like to work with us as a partner? Just reply to this e-mail.\n\nDeima Travels · Partner desk\nColombo, Sri Lanka\n";
    } else {
      $subject = 'Your Deima Travels partner code';
      $body = "Hello $name,\n\nWelcome to the Deima Travels partner site" . ($j['company'] ? " for {$j['company']}" : '') . ".\n\n"
        . "  Site:   https://business.deima.travel/\n  E-mail: {$j['email']}\n  Code:   $pretty\n\n"
        . "Choose \"I'm a partner\" and sign in with this e-mail and code. Your access has no time limit; please keep the code private.\n"
        . "If you lose it, reply to this e-mail and we will send a new one (the old code then stops working).\n\nDeima Travels · Partner desk\nColombo, Sri Lanka\n";
    }
    $headers = implode("\r\n", ['From: Deima Travels Partners <' . $MC['from'] . '>', 'Reply-To: ' . $MC['reply'],
      'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: 8bit', 'X-Mailer: deima-b2b']);
    $ok = @mail($j['email'], '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, '-f' . $MC['from']);
    if (!$ok) { $e = error_get_last(); m_log("mail to {$j['email']} failed"); $notes[] = 'mail() failed' . ($e ? ': ' . substr($e['message'], 0, 120) : ''); $fail++; continue; }
    if (m_rpc('b2b_srv_code', ['s' => $MC['srv'], 'p_id' => $j['id'], 'p_hash' => m_codeHash($code)]) !== true) { m_log("could not store code for {$j['id']}"); $notes[] = 'code not stored'; }
    m_log("sent {$j['kind']} code to {$j['email']}");
    $sent++;
  }
  if ($jobs || $how === 'cron') m_ping("$how · php " . PHP_SAPI . ' · ' . count($jobs) . " waiting · $sent sent · $fail failed" . ($notes ? ' · ' . implode('; ', $notes) : ''));
}

b2b_send_waiting(defined('B2B_INLINE') ? 'gate' : 'cron');
