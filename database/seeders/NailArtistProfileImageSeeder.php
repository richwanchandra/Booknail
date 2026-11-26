<?php

namespace Database\Seeders;

use App\Models\NailArtist;
use Illuminate\Database\Seeder;
use RuntimeException;

class NailArtistProfileImageSeeder extends Seeder
{
    public function run(): void
    {
        $imageFiles = [
            'therapist-portrait-1.png',
            'therapist-portrait-2.png',
            'therapist-portrait-3.png',
        ];

        $artists = NailArtist::whereNull('photo')->orderBy('id')->limit(count($imageFiles))->get();

        foreach ($artists as $index => $artist) {
            $path = __DIR__.'/images/'.$imageFiles[$index];
            $contents = file_get_contents($path);

            if ($contents === false) {
                throw new RuntimeException("Unable to read nail artist profile image: {$path}");
            }

            $artist->update([
                'photo' => 'data:image/png;base64,'.base64_encode($contents),
            ]);
        }
    }
}
