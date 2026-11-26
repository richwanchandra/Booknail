<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Seeder;
use RuntimeException;

class ServiceCatalogImageSeeder extends Seeder
{
    public function run(): void
    {
        $imageByService = [
            'Basic Manicure' => 'service-manicure.jpg',
            'Gel Manicure' => 'service-gel-extension.jpg',
            'French Manicure' => 'service-french-bridal.jpg',
            'Basic Pedicure' => 'service-manicure.jpg',
            'Spa Pedicure Deluxe' => 'service-manicure.jpg',
            'Gel Pedicure' => 'service-gel-extension.jpg',
            'Nail Art Simple' => 'service-french-bridal.jpg',
            'Nail Art Character' => 'service-custom-nail-art.jpg',
            'Nail Art Bridal' => 'service-french-bridal.jpg',
            'Acrylic Extension' => 'service-custom-nail-art.jpg',
            'Soft Gel Extension' => 'service-gel-extension.jpg',
            'Refill Extension' => 'service-manicure.jpg',
            'Hand & Foot Spa' => 'service-manicure.jpg',
            'Paraffin Wax Treatment' => 'service-manicure.jpg',
            'Nail Repair & Remove' => 'service-manicure.jpg',
        ];

        foreach ($imageByService as $serviceName => $fileName) {
            $service = Service::where('name', $serviceName)->first();
            if (! $service || filled($service->image)) {
                continue;
            }

            $path = __DIR__.'/images/'.$fileName;
            if (! is_file($path)) {
                throw new RuntimeException("Service catalog image not found: {$path}");
            }

            $contents = file_get_contents($path);
            if ($contents === false) {
                throw new RuntimeException("Unable to read service catalog image: {$path}");
            }

            $service->image = 'data:image/jpeg;base64,'.base64_encode($contents);
            $service->save();
        }
    }
}
