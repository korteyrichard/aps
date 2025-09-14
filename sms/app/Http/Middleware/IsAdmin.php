<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class IsAdmin
{
    public function handle(Request $request, Closure $next)
    {
        if (auth()->check() && auth()->user()->role === 'admin') {
            return $next($request);
        }
        
        auth()->logout();
        return redirect()->route('login')->with('error', 'Access denied. You do not have admin privileges.');
    }
}
