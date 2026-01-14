<?php

$modulesDir = __DIR__ . '/../app-modules';

// Ambil daftar modul terinstall dari composer (installed.php)
$installedFile = base_path('vendor/composer/installed.php');

if (!file_exists($installedFile)) {
    throw new RuntimeException("Composer installed.php not found at: {$installedFile}");
}

$data = require $installedFile;

// Versi composer 2: $data['versions']
$installedModules = [];
if (isset($data['versions'])) {
    foreach ($data['versions'] as $name => $info) {
        if (str_starts_with($name, 'modules/')) {
            $installedModules[] = basename($name);
        }
    }
}

// Loop hanya module yang ada di daftar terinstall
foreach ($installedModules as $module) {
    $routesPath = $modulesDir . '/' . $module . '/routes';

    if (is_dir($routesPath)) {
        foreach (glob($routesPath . '/*.php') as $routeFile) {
            require $routeFile;
        }
    }
}
