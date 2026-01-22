<?php

return [
    'stateful' => explode(',', env('SANCTUM_STATEFUL_DOMAINS', 'localhost')),
    'guard' => ['web'],
    'expiration' => null,
    'middleware' => [
        'verify_csrf_token' => '\\App\\Http\\Middleware\\VerifyCsrfToken',
        'encrypt_cookies' => '\\App\\Http\\Middleware\\EncryptCookies',
    ],
];
