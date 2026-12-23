<?php
// Counts page views per month and page; for the first page of a visit, also the site the visitor came from (its name only)
// and whether the screen is a phone's. Stores nothing else: no IP address, no user agent, no cookie, no identifier.
declare(strict_types=1);
require __DIR__ . '/data/count.php';

only_post();
$path = $_POST['path'] ?? '';
$entry = $_POST['entry'] ?? null;
$device = $_POST['device'] ?? null;
// Only a page the site really has, so nobody can fill the file with made-up paths.
if (!is_string($path) || strlen($path) > 120 || !preg_match('#^/(?:(?:en|fr|nl)/(?:[a-z0-9-]+/)*)?$#', $path) || !is_file(dirname(__DIR__) . $path . 'index.html')) fail(400);
if ($entry !== null && (!is_string($entry) || strlen($entry) > 100 || !preg_match('/^(?:direct|[a-z0-9-]+(?:\.[a-z0-9-]+)+)$/', $entry))) fail(400);
if ($device !== null && !in_array($device, ['phone', 'computer'], true)) fail(400);

bump('views', function (array $month) use ($path, $entry, $device): array {
	$month['pages'][$path] = ($month['pages'][$path] ?? 0) + 1;
	if ($entry !== null) {
		// A cap on distinct sources, so a script inventing site names cannot grow the file without end.
		if (!isset($month['sources'][$entry]) && count($month['sources'] ?? []) >= 300) $entry = 'other';
		$month['sources'][$entry] = ($month['sources'][$entry] ?? 0) + 1;
		if ($device !== null) $month['devices'][$device] = ($month['devices'][$device] ?? 0) + 1;
	}
	return $month;
});
