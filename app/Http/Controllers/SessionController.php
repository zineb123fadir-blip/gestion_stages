<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SessionController extends Controller
{
    function form()
    {
        return view('form');
    }
    function store(Request $request){
        session()->put('nom', $request->nom);
        session()->put('age', $request->age);
        session()->flash('message', 'Données enregistrées en session avec succès !');
        return redirect()->route('profile');
    }
    function profile(){
        if(!session()->has('nom')){
            return redirect()->route('form');
        }
        $nom = session('nom');
        $age = session('age');
        return view('profile', compact('nom', 'age'));
    }
    function destroy(){
        session()->flush();
        return redirect()->route('form');
    }
}