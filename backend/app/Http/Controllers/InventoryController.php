<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Warehouse;

class InventoryController extends Controller
{
    public function store(Request $request)
    {
        $warehouse = Warehouse::firstOrCreate(
            ['name' => 'Main Hub'],
            ['capacity' => 1000, 'used_space' => 850]
        );

        if ($warehouse->used_space > $warehouse->capacity * 0.8) {
            return "Warning: Near capacity";
        }
    }
}