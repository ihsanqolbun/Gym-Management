<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified', 'role:developer,owner,admin'])->name('dashboard');

Route::get('/booking', function () {
    return Inertia::render('Booking/Index');
})->middleware(['auth', 'verified'])->name('booking.index');

Route::get('/booking/create', function () {
    return Inertia::render('Booking/Create');
})->middleware(['auth', 'verified'])->name('booking.create');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::get('/coaches', function () {
    return Inertia::render('Coach/Index');
})->middleware(['auth', 'verified', 'role:developer,owner,admin'])->name('coaches.index');

Route::get('/coaches/create', function () {
    return Inertia::render('Coach/Create');
})->middleware(['auth', 'verified', 'role:developer,admin'])->name('coaches.create');

Route::get('/coaches/{coach}/edit', function (\App\Models\Coach $coach) {
    return Inertia::render('Coach/Edit', [
        'coachId' => $coach->id,
    ]);
})->middleware(['auth', 'verified', 'role:developer,admin'])->name('coaches.edit');

Route::get('/class-schedules', function () {
    return Inertia::render('ClassSchedule/Index');
})->middleware(['auth', 'verified', 'role:developer,admin'])->name('class-schedules.index'); // BERUBAH

Route::get('/class-schedules/create', function () {
    return Inertia::render('ClassSchedule/Create');
})->middleware(['auth', 'verified', 'role:developer,admin'])->name('class-schedules.create');

Route::get('/class-schedules/{class_schedule}/edit', function (\App\Models\ClassSchedule $class_schedule) {
    return Inertia::render('ClassSchedule/Edit', [
        'scheduleId' => $class_schedule->id,
    ]);
})->middleware(['auth', 'verified', 'role:developer,admin'])->name('class-schedules.edit');

Route::get('/memberships', function () {
    return Inertia::render('Membership/Index');
})->middleware(['auth', 'verified'])->name('memberships.index');

Route::get('/memberships/create', function () {
    return Inertia::render('Membership/Create');
})->middleware(['auth', 'verified'])->name('memberships.create');

Route::get('/memberships/{membership}/edit', function (\App\Models\Membership $membership) {
    return Inertia::render('Membership/Edit', [
        'membershipId' => $membership->id,
    ]);
})->middleware(['auth', 'verified', 'role:developer,admin'])->name('memberships.edit');

Route::get('/private-sessions', function () {
    return Inertia::render('PrivateSession/Index');
})->middleware(['auth', 'verified'])->name('private-sessions.index');

Route::get('/private-sessions/create', function () {
    return Inertia::render('PrivateSession/Create');
})->middleware(['auth', 'verified'])->name('private-sessions.create');

// Halaman publik
Route::get('/schedule', fn () => Inertia::render('Public/Schedule'))->name('public.schedule');

Route::get('/membership', fn () => Inertia::render('Public/Membership'))->name('public.membership');

Route::get('/team', fn () => Inertia::render('Public/Team'))->name('public.team');

Route::get('/gallery', fn () => Inertia::render('Public/Gallery'))->name('public.gallery');

Route::get('/contact', fn () => Inertia::render('Public/Contact'))->name('public.contact');

require __DIR__.'/auth.php';