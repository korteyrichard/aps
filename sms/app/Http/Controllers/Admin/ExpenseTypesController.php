<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ExpenseType;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ExpenseTypesController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/ExpenseTypes/Index', [
            'expenseTypes' => ExpenseType::latest()->paginate(10),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/ExpenseTypes/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);

        ExpenseType::create($validated);

        return redirect()->route('admin.expense-types.index')
            ->with('success', 'Expense type created successfully.');
    }

    public function edit(ExpenseType $expenseType)
    {
        return Inertia::render('Admin/ExpenseTypes/Edit', [
            'expenseType' => $expenseType,
        ]);
    }

    public function update(Request $request, ExpenseType $expenseType)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);

        $expenseType->update($validated);

        return redirect()->route('admin.expense-types.index')
            ->with('success', 'Expense type updated successfully.');
    }

    public function destroy(ExpenseType $expenseType)
    {
        $expenseType->delete();

        return redirect()->route('admin.expense-types.index')
            ->with('success', 'Expense type deleted successfully.');
    }
}
