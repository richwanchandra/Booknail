@props([
    'artist' => null,
    'name' => null,
])

@php
    $artistName = $name ?? data_get($artist, 'user.name') ?? 'Nail Artist';
    $photoUrl = data_get($artist, 'photo_url');
    $initials = collect(preg_split('/\s+/', trim($artistName)))
        ->filter()
        ->take(2)
        ->map(fn ($part) => mb_substr($part, 0, 1))
        ->implode('');
@endphp

@if($photoUrl)
    <img src="{{ $photoUrl }}" alt="Foto profil {{ $artistName }}"
         {{ $attributes->class(['w-10 h-10 rounded-full object-cover shrink-0']) }}>
@else
    <span role="img" aria-label="Inisial {{ $artistName }}"
          {{ $attributes->class(['w-10 h-10 rounded-full bg-gradient-brand text-white font-bold flex items-center justify-center shrink-0']) }}>
        {{ mb_strtoupper($initials ?: 'NA') }}
    </span>
@endif
