<?php
/* business.deima.travel · sends partner codes and 24-hour pass codes.
   Run by cron every 2 minutes: php ~/b2b-gate/mailer.php
   Asks Deima One which codes are waiting (staff approved a pass, added a partner or asked for a new code),
   makes a fresh code, e-mails it from partners@deima.travel and then stores only its hash in Deima One. */
declare(strict_types=1);
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
$C = require dirname(__DIR__) . '/b2b-config.php';

function rpc(string $fn, array $args) {
  global $C;
  $ch = curl_init(rtrim($C['sb'], '/') . '/rest/v1/rpc/' . $fn);
  curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 20,
    CURLOPT_HTTPHEADER => ['apikey: ' . $C['key'], 'Content-Type: application/json'], CURLOPT_POSTFIELDS => json_encode($args)]);
  $out = curl_exec($ch); $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch);
  if ($out === false || $code >= 300) { fwrite(STDERR, date('c') . " $fn failed ($code) $out\n"); return null; }
  return json_decode($out, true);
}
function newCode(): string { $a = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; $s = ''; for ($i = 0; $i < 8; $i++) $s .= $a[random_int(0, strlen($a) - 1)]; return $s; }
function codeHash(string $code): string { global $C; return hash_hmac('sha256', strtoupper($code), $C['pepper']); }

$jobs = rpc('b2b_srv_jobs', ['s' => $C['srv']]);
if (!is_array($jobs)) exit(1);
foreach ($jobs as $j) {
  $code = newCode();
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
  $headers = implode("\r\n", ['From: Deima Travels Partners <' . $C['from'] . '>', 'Reply-To: ' . $C['reply'],
    'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: 8bit', 'X-Mailer: deima-b2b']);
  if (!mail($j['email'], $subject, $body, $headers, '-f' . $C['from'])) { fwrite(STDERR, date('c') . " mail to {$j['email']} failed\n"); continue; }
  if (rpc('b2b_srv_code', ['s' => $C['srv'], 'p_id' => $j['id'], 'p_hash' => codeHash($code)]) !== true) fwrite(STDERR, date('c') . " could not store code for {$j['id']}\n");
  echo date('c') . " sent {$j['kind']} code to {$j['email']}\n";
}
