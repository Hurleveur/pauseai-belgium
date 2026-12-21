<?php
// Counts opens ("open in your email app") and copies of the example email per month, kind of representative and language.
// Stores nothing else: no IP address, no user agent, no cookie, no identifier, and never reads them.
declare(strict_types=1);
// A warning printed before the status line would turn a 500 into a 200 and show the server path.
ini_set('display_errors', '0');

// The counts sit in data/, which has its own .htaccess denying all web access: the host's folder above
// the web root cannot be derived safely, and a folder that is not writable there would lose every count.
const COUNTS = __DIR__ . '/data/counts.json';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
	header('Allow: POST');
	http_response_code(405);
	exit;
}

$action = $_POST['action'] ?? '';
$type = $_POST['type'] ?? '';
$lang = $_POST['lang'] ?? '';
if (!is_string($action) || !in_array($action, ['open', 'copy'], true) || !is_string($type) || !is_string($lang) || !in_array($type, ['mep', 'federal', 'regional'], true) || !in_array($lang, ['en', 'fr', 'nl'], true)) {
	http_response_code(400);
	exit;
}

$file = fopen(COUNTS, 'c+');
if ($file === false || !flock($file, LOCK_EX)) {
	http_response_code(500);
	exit;
}
$counts = json_decode(stream_get_contents($file) ?: '{}', true);
if (!is_array($counts)) {
	// An unreadable file is left alone rather than overwritten with a fresh count.
	flock($file, LOCK_UN);
	http_response_code(500);
	exit;
}
$month = gmdate('Y-m');
$counts[$month][$action][$type][$lang] = ($counts[$month][$action][$type][$lang] ?? 0) + 1;
$json = json_encode($counts, JSON_PRETTY_PRINT);
// Truncating before a failed encode would wipe every past count.
if ($json === false) {
	flock($file, LOCK_UN);
	http_response_code(500);
	exit;
}
ftruncate($file, 0);
rewind($file);
fwrite($file, $json);
fflush($file);
flock($file, LOCK_UN);
fclose($file);

http_response_code(204);
