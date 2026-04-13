<?php

namespace App\Http\Controllers;

use App\Models\Stage;
use Illuminate\Http\Request;

class StageController extends Controller
{
    // 📌 afficher stages
    public function index()
    {
        return response()->json(Stage::all());
    }

    // 📌 ajouter stage
    public function store(Request $request)
    {
        $request->validate([
            'titre' => 'required',
            'description' => 'required',
            'entreprise' => 'required',
            'date_debut' => 'nullable|date',
            'date_fin' => 'nullable|date',
        ]);

        $stage = Stage::create([
            'titre' => $request->titre,
            'description' => $request->description,
            'entreprise' => $request->entreprise,
            'date_debut' => $request->date_debut,
            'date_fin' => $request->date_fin,
        ]);

        return response()->json([
            'message' => 'Stage ajouté avec succès',
            'data' => $stage
        ]);
    }

    // ❌ supprimer stage (admin)
    public function destroy($id)
    {
        $stage = Stage::find($id);

        if (!$stage) {
            return response()->json([
                'message' => 'Stage non trouvé'
            ], 404);
        }

        $stage->delete();

        return response()->json([
            'message' => 'Stage supprimé avec succès'
        ]);
    }
}