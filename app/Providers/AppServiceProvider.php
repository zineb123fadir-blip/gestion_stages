<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Auth\Notifications\ResetPassword; // 🔥 مهم

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // 🔥 هنا الحل ديال reset password
        ResetPassword::createUrlUsing(function ($notifiable, $token) {
            return "http://localhost:5173/reset-password?token=$token&email=" . $notifiable->getEmailForPasswordReset();
        });
    }
}