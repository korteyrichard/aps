<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Fee as FeeType;
use App\Models\Classroom;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FeeTypesController extends Controller
{
    public function index()
    {
        // paginate so the frontend receives a structure with `data`, `links`, and pagination meta
        $feeTypes = FeeType::latest()->paginate(10);

        $feeTypes->getCollection()->transform(function ($ft) {
            return [
                'id' => $ft->id,
                'amount' => (string) $ft->amount,
                'description' => $ft->description ?? $ft->name,
            ];
        });

        return Inertia::render('Admin/Fees/Index', [
            'fees' => $feeTypes,
        ]);
    }

    public function create()
    {
    return Inertia::render('Admin/Fees/Create', []);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'nullable|string|max:255',
            'description' => 'required|string',
            'amount' => 'required|numeric|min:0',
        ]);

        $fee = FeeType::create([
            'name' => $validated['name'] ?? null,
            'description' => $validated['description'],
            'amount' => $validated['amount'],
        ]);

        return redirect()->route('admin.fees.index')
            ->with('success', 'Fee created successfully.');
    }

    public function show(FeeType $feeType)
    {
        return Inertia::render('Admin/Fees/Show', [
            'fee' => $feeType,
        ]);
    }

    public function edit(FeeType $feeType)
    {
        return Inertia::render('Admin/Fees/Edit', [
            'fee' => $feeType,
        ]);
    }

    public function update(Request $request, FeeType $feeType)
    {
        $validated = $request->validate([
            'name' => 'nullable|string|max:255',
            'description' => 'required|string',
            'amount' => 'required|numeric|min:0',
        ]);

        $feeType->update([
            'name' => $validated['name'] ?? null,
            'description' => $validated['description'],
            'amount' => $validated['amount'],
        ]);

        return redirect()->route('admin.fees.index')
            ->with('success', 'Fee updated successfully.');
    }

    public function destroy(FeeType $feeType)
    {
        $feeType->delete();

        return redirect()->route('admin.fees.index')
            ->with('success', 'Fee deleted successfully.');
    }
}