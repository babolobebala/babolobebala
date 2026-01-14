<?php

namespace App\Traits;

use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Auth;

trait FileUploadTrait
{
    /**
     * Upload file ke storage dan kembalikan path.
     */
    protected function uploadFile($request, string $fieldName, string $folder = 'upload', string $prefix = 'file'): ?string
    {
        $user = Auth::user();

        if ($request->hasFile($fieldName)) {
            $file = $request->file($fieldName);
            $ext = $file->getClientOriginalExtension();
            $filename = "{$prefix}_" . "{$user->username}_" . time() . "." . $ext;

            // simpan ke storage/app/public/uploads/invs
            $path = $file->storeAs($folder, $filename, 'public');

            // return path relative ke storage (biar bisa diakses di URL)
            return "storage/" . $path;
        }
        return null;
    }

    /**
     * Hapus file lama dari storage.
     */
    protected function deleteFile(?string $path): void
    {
        if ($path) {
            // karena di DB kita simpan "storage/..." maka kita hapus prefix
            $relativePath = str_replace('storage/', '', $path);
            Storage::disk('public')->delete($relativePath);
        }
    }
}
