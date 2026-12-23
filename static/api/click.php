<?php
// Counts opens ("open in your email app") and copies of the example email per month, kind of representative and language.
// Stores nothing else: no IP address, no user agent, no cookie, no identifier, and never reads them.
declare(strict_types=1);
require __DIR__ . '/data/count.php';

only_post();
$action = $_POST['action'] ?? '';
$type = $_POST['type'] ?? '';
$lang = $_POST['lang'] ?? '';
if (!is_string($action) || !in_array($action, ['open', 'copy'], true) || !is_string($type) || !is_string($lang) || !in_array($type, ['mep', 'federal', 'regional'], true) || !in_array($lang, ['en', 'fr', 'nl'], true)) fail(400);

// The file keeps its first name, counts.json, so the counts already on the server carry on.
bump('counts', function (array $month) use ($action, $type, $lang): array {
	$month[$action][$type][$lang] = ($month[$action][$type][$lang] ?? 0) + 1;
	return $month;
});
