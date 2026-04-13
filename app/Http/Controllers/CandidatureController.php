<?php

namespace App\Http\Controllers;

use App\Models\Candidature;
use Illuminate\Http\Request;

class CandidatureController extends Controller
{
    // 📌 Postuler (avec CV et lettre de motivation)
    public function store(Request $request)
    {
        $request->validate([
            'stage_id' => 'required|exists:stages,id',
            'cv' => 'required|file|mimes:pdf,doc,docx|max:2048',
            'lettre_motivation' => 'required|file|mimes:pdf,doc,docx|max:2048',
        ]);

        $user = $request->user();

        // ❌ منع التكرار
        $exists = Candidature::where('user_id', $user->id)
            ->where('stage_id', $request->stage_id)
            ->first();

        if ($exists) {
            return response()->json([
                'message' => 'لقد قمت بالتقديم مسبقاً'
            ], 409);
        }

        // 📁 تخزين الملفات
        $cvPath = $request->file('cv')->store('cvs', 'public');
        $lettrePath = $request->file('lettre_motivation')->store('lettres', 'public');

        // ✅ إنشاء candidature
        $candidature = Candidature::create([
            'user_id' => $user->id,
            'stage_id' => $request->stage_id,
            'cv' => $cvPath,
            'lettre_motivation' => $lettrePath,
            'statut' => 'en_attente',
        ]);

        return response()->json([
            'message' => 'Candidature envoyée avec succès',
            'data' => $candidature
        ], 201);
    }

    // 📌 Mes candidatures ديال stagiaire
    public function mesCandidatures($user_id)
    {
        $candidatures = Candidature::with(['stage', 'user'])
            ->where('user_id', $user_id)
            ->orderBy('id', 'desc')
            ->get();

        return response()->json($candidatures);
    }

    // 📌 عرض جميع candidatures
    public function index()
    {
        $candidatures = Candidature::with(['user', 'stage'])
            ->orderBy('id', 'desc')
            ->get();

        return response()->json($candidatures);
    }

    // 📌 تغيير statut
    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'statut' => 'required|in:en_attente,accepté,refusé',
        ]);

        $candidature = Candidature::with(['user', 'stage'])->findOrFail($id);

        $candidature->statut = $request->statut;
        $candidature->save();

        return response()->json([
            'message' => 'Statut mis à jour avec succès',
            'data' => $candidature
        ]);
    }
}