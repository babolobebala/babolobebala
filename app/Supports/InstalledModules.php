<?php

namespace App\Supports;

class InstalledModules
{
    public static function all(): array
    {
        $installedFile = base_path('vendor/composer/installed.php');

        $data = require $installedFile;
        $modules = [];

        if (isset($data['versions'])) {
            foreach ($data['versions'] as $name => $info) {
                if (str_starts_with($name, 'modules/')) {
                    $modules[] = basename($name);
                }
            }
        }

        return $modules;
    }
}
