<?php

namespace App\Enums;

enum UserRoleEnum: string
{
    case ADMIN = 'admin';

    case EDITOR = 'editor';

    case USER = 'user';
}