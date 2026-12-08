<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class DummyLoginRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /** @return array<string, array<int, mixed>> */
    public function rules(): array
    {
        return [
            'user_id' => [
                'required',
                'string',
                Rule::in(array_keys(config('dummy-users.users', []))),
                Rule::exists('users', 'synthetic_key')->where('is_synthetic', true),
            ],
        ];
    }
}
