<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__ . '/../routes/web.php',
        api: __DIR__ . '/../routes/api.php',
        commands: __DIR__ . '/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // Railway reçoit les visites en HTTPS puis les transmet à Laravel :
        // on fait confiance à son proxy pour que les liens (photos, PDF) restent en https://
        $middleware->trustProxies(at: '*');

        // Raccourci utilisé dans les routes : ->middleware('role:gestionnaire,administrateur')
        $middleware->alias([
            'role' => \App\Http\Middleware\VerifierRole::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        //
    })->create();