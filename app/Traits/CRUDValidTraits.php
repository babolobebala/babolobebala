<?php

namespace App\Traits;

trait CRUDValidTraits
{
    public function validate($rule, $request)
    {
        $requestKeys = array_keys($request->all());
        $rules = array_intersect_key($rule, array_flip($requestKeys));
        $validated = $request->validate($rules);
        return $validated;
    }
}
