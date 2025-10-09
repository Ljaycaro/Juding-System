<?php

namespace App\Enums;

enum ScoringStatus : string
{
    case ONGOING = 'ONGOING';
    case DONE = 'DONE';
    case UPCOMING = 'UPCOMING';
}
