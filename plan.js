const PLANOS={
 "masc": [
  {
   "id": "A",
   "nome": "Peito, ombro e tríceps",
   "ex": [
    {
     "id": "Barbell_Bench_Press_-_Medium_Grip",
     "nome": "Supino reto com barra",
     "series": 4,
     "reps": "8-10",
     "desc": 90,
     "m": "peito"
    },
    {
     "id": "Incline_Dumbbell_Press",
     "nome": "Supino inclinado com halteres",
     "series": 3,
     "reps": "8-12",
     "desc": 90,
     "m": "peito"
    },
    {
     "id": "Butterfly",
     "nome": "Crucifixo na máquina",
     "series": 3,
     "reps": "10-12",
     "desc": 60,
     "m": "peito"
    },
    {
     "id": "Dumbbell_Shoulder_Press",
     "nome": "Desenvolvimento com halteres",
     "series": 3,
     "reps": "8-12",
     "desc": 90,
     "m": "ombro"
    },
    {
     "id": "Side_Lateral_Raise",
     "nome": "Elevação lateral",
     "series": 3,
     "reps": "12-15",
     "desc": 60,
     "m": "ombro"
    },
    {
     "id": "Triceps_Pushdown",
     "nome": "Tríceps na polia",
     "series": 3,
     "reps": "10-12",
     "desc": 60,
     "m": "triceps"
    }
   ]
  },
  {
   "id": "B",
   "nome": "Costas e bíceps",
   "ex": [
    {
     "id": "Wide-Grip_Lat_Pulldown",
     "nome": "Puxada frontal",
     "series": 4,
     "reps": "8-12",
     "desc": 90,
     "m": "costas"
    },
    {
     "id": "Bent_Over_Barbell_Row",
     "nome": "Remada curvada com barra",
     "series": 3,
     "reps": "8-10",
     "desc": 90,
     "m": "costas"
    },
    {
     "id": "Seated_Cable_Rows",
     "nome": "Remada baixa na polia",
     "series": 3,
     "reps": "10-12",
     "desc": 90,
     "m": "costas"
    },
    {
     "id": "Face_Pull",
     "nome": "Face pull",
     "series": 3,
     "reps": "12-15",
     "desc": 60,
     "m": "ombro"
    },
    {
     "id": "Barbell_Curl",
     "nome": "Rosca direta com barra",
     "series": 3,
     "reps": "8-12",
     "desc": 60,
     "m": "biceps"
    },
    {
     "id": "Hammer_Curls",
     "nome": "Rosca martelo",
     "series": 3,
     "reps": "10-12",
     "desc": 60,
     "m": "biceps"
    }
   ]
  },
  {
   "id": "C",
   "nome": "Pernas e abdômen",
   "ex": [
    {
     "id": "Barbell_Squat",
     "nome": "Agachamento livre",
     "series": 4,
     "reps": "8-10",
     "desc": 120,
     "m": "quadriceps"
    },
    {
     "id": "Leg_Press",
     "nome": "Leg press",
     "series": 3,
     "reps": "10-12",
     "desc": 90,
     "m": "quadriceps"
    },
    {
     "id": "Romanian_Deadlift",
     "nome": "Levantamento terra romeno",
     "series": 3,
     "reps": "8-10",
     "desc": 90,
     "m": "posterior"
    },
    {
     "id": "Leg_Extensions",
     "nome": "Cadeira extensora",
     "series": 3,
     "reps": "12-15",
     "desc": 60,
     "m": "quadriceps"
    },
    {
     "id": "Lying_Leg_Curls",
     "nome": "Mesa flexora",
     "series": 3,
     "reps": "10-12",
     "desc": 60,
     "m": "biceps"
    },
    {
     "id": "Standing_Calf_Raises",
     "nome": "Panturrilha em pé",
     "series": 4,
     "reps": "12-15",
     "desc": 45,
     "m": "panturrilha"
    },
    {
     "id": "Cable_Crunch",
     "nome": "Abdominal na polia",
     "series": 3,
     "reps": "12-15",
     "desc": 45,
     "m": "abdomen"
    }
   ]
  },
  {
   "id": "A2",
   "nome": "Peito, ombro e tríceps",
   "ex": [
    {
     "id": "Incline_Dumbbell_Press",
     "nome": "Supino inclinado com halteres",
     "series": 4,
     "reps": "8-12",
     "desc": 90,
     "m": "peito"
    },
    {
     "id": "Dumbbell_Bench_Press",
     "nome": "Supino reto com halteres",
     "series": 3,
     "reps": "8-12",
     "desc": 90,
     "m": "peito"
    },
    {
     "id": "Cable_Crossover",
     "nome": "Crossover na polia",
     "series": 3,
     "reps": "12-15",
     "desc": 60,
     "m": "peito"
    },
    {
     "id": "Dumbbell_Shoulder_Press",
     "nome": "Desenvolvimento com halteres",
     "series": 3,
     "reps": "8-12",
     "desc": 90,
     "m": "ombro"
    },
    {
     "id": "Side_Lateral_Raise",
     "nome": "Elevação lateral",
     "series": 3,
     "reps": "12-15",
     "desc": 60,
     "m": "ombro"
    },
    {
     "id": "EZ-Bar_Skullcrusher",
     "nome": "Tríceps testa",
     "series": 3,
     "reps": "10-12",
     "desc": 60,
     "m": "triceps"
    }
   ]
  },
  {
   "id": "A3",
   "nome": "Peito, ombro e tríceps",
   "ex": [
    {
     "id": "Barbell_Incline_Bench_Press_-_Medium_Grip",
     "nome": "Supino inclinado com barra",
     "series": 4,
     "reps": "8-10",
     "desc": 90,
     "m": "peito"
    },
    {
     "id": "Leverage_Chest_Press",
     "nome": "Supino na máquina",
     "series": 3,
     "reps": "10-12",
     "desc": 90,
     "m": "peito"
    },
    {
     "id": "Dumbbell_Flyes",
     "nome": "Crucifixo com halteres",
     "series": 3,
     "reps": "10-12",
     "desc": 60,
     "m": "peito"
    },
    {
     "id": "Arnold_Dumbbell_Press",
     "nome": "Desenvolvimento Arnold",
     "series": 3,
     "reps": "8-12",
     "desc": 90,
     "m": "ombro"
    },
    {
     "id": "Front_Dumbbell_Raise",
     "nome": "Elevação frontal",
     "series": 3,
     "reps": "12-15",
     "desc": 60,
     "m": "ombro"
    },
    {
     "id": "Dips_-_Triceps_Version",
     "nome": "Mergulho nas paralelas",
     "series": 3,
     "reps": "8-12",
     "desc": 60,
     "m": "triceps"
    }
   ]
  }
 ],
 "fem": [
  {
   "id": "A",
   "nome": "Quadríceps e glúteos",
   "ex": [
    {
     "id": "Leg_Press",
     "nome": "Leg press 45°",
     "series": 4,
     "reps": "10-15",
     "desc": 90,
     "m": "quadriceps"
    },
    {
     "id": "Barbell_Squat",
     "nome": "Agachamento livre ou no Smith",
     "series": 4,
     "reps": "8-12",
     "desc": 120,
     "m": "quadriceps"
    },
    {
     "id": "Hack_Squat",
     "nome": "Agachamento hack",
     "series": 3,
     "reps": "10-15",
     "desc": 90,
     "m": "quadriceps"
    },
    {
     "id": "Leg_Extensions",
     "nome": "Cadeira extensora",
     "series": 3,
     "reps": "12-15",
     "desc": 60,
     "m": "quadriceps"
    },
    {
     "id": "Barbell_Hip_Thrust",
     "nome": "Elevação pélvica (hip thrust)",
     "series": 4,
     "reps": "10-15",
     "desc": 90,
     "m": "gluteos"
    }
   ]
  },
  {
   "id": "B",
   "nome": "Superior e abdômen",
   "ex": [
    {
     "id": "Wide-Grip_Lat_Pulldown",
     "nome": "Puxada frontal",
     "series": 3,
     "reps": "10-12",
     "desc": 60,
     "m": "costas"
    },
    {
     "id": "Seated_Cable_Rows",
     "nome": "Remada baixa na polia",
     "series": 3,
     "reps": "10-12",
     "desc": 60,
     "m": "costas"
    },
    {
     "id": "Dumbbell_Shoulder_Press",
     "nome": "Desenvolvimento com halteres",
     "series": 3,
     "reps": "10-12",
     "desc": 60,
     "m": "ombro"
    },
    {
     "id": "Side_Lateral_Raise",
     "nome": "Elevação lateral",
     "series": 3,
     "reps": "12-15",
     "desc": 45,
     "m": "ombro"
    },
    {
     "id": "Incline_Dumbbell_Press",
     "nome": "Supino inclinado com halteres",
     "series": 3,
     "reps": "10-12",
     "desc": 60,
     "m": "peito"
    },
    {
     "id": "Triceps_Pushdown",
     "nome": "Tríceps na polia",
     "series": 3,
     "reps": "12-15",
     "desc": 45,
     "m": "triceps"
    },
    {
     "id": "Crunches",
     "nome": "Abdominal supra",
     "series": 3,
     "reps": "15-20",
     "desc": 45,
     "m": "abdomen"
    }
   ]
  },
  {
   "id": "C",
   "nome": "Glúteos e posterior",
   "ex": [
    {
     "id": "Romanian_Deadlift",
     "nome": "Levantamento terra romeno",
     "series": 4,
     "reps": "8-12",
     "desc": 90,
     "m": "posterior"
    },
    {
     "id": "Split_Squat_with_Dumbbells",
     "nome": "Agachamento búlgaro",
     "series": 3,
     "reps": "10 cada",
     "desc": 60,
     "m": "quadriceps"
    },
    {
     "id": "Seated_Leg_Curl",
     "nome": "Cadeira flexora",
     "series": 3,
     "reps": "10-12",
     "desc": 60,
     "m": "biceps"
    },
    {
     "id": "One-Legged_Cable_Kickback",
     "nome": "Coice na polia",
     "series": 3,
     "reps": "12-15",
     "desc": 45,
     "m": "gluteos"
    },
    {
     "id": "Thigh_Abductor",
     "nome": "Cadeira abdutora",
     "series": 3,
     "reps": "15-20",
     "desc": 45,
     "m": "gluteos"
    },
    {
     "id": "Plank",
     "nome": "Prancha",
     "series": 3,
     "reps": "30-45 s",
     "desc": 45,
     "m": "abdomen"
    }
   ]
  },
  {
   "id": "A2",
   "nome": "Quadríceps e glúteos",
   "ex": [
    {
     "id": "Hack_Squat",
     "nome": "Agachamento hack",
     "series": 4,
     "reps": "10-12",
     "desc": 90,
     "m": "quadriceps"
    },
    {
     "id": "Dumbbell_Lunges",
     "nome": "Avanço com halteres",
     "series": 3,
     "reps": "10 cada",
     "desc": 60,
     "m": "quadriceps"
    },
    {
     "id": "Leg_Press",
     "nome": "Leg press 45°",
     "series": 3,
     "reps": "12-15",
     "desc": 90,
     "m": "quadriceps"
    },
    {
     "id": "Leg_Extensions",
     "nome": "Cadeira extensora",
     "series": 3,
     "reps": "12-15",
     "desc": 60,
     "m": "quadriceps"
    },
    {
     "id": "One-Legged_Cable_Kickback",
     "nome": "Coice na polia",
     "series": 3,
     "reps": "12-15",
     "desc": 45,
     "m": "gluteos"
    }
   ]
  },
  {
   "id": "A3",
   "nome": "Quadríceps e glúteos",
   "ex": [
    {
     "id": "Barbell_Hip_Thrust",
     "nome": "Elevação pélvica (hip thrust)",
     "series": 4,
     "reps": "10-15",
     "desc": 90,
     "m": "gluteos"
    },
    {
     "id": "Goblet_Squat",
     "nome": "Agachamento goblet",
     "series": 3,
     "reps": "12-15",
     "desc": 60,
     "m": "quadriceps"
    },
    {
     "id": "Split_Squat_with_Dumbbells",
     "nome": "Agachamento búlgaro",
     "series": 3,
     "reps": "10 cada",
     "desc": 60,
     "m": "quadriceps"
    },
    {
     "id": "Leg_Extensions",
     "nome": "Cadeira extensora",
     "series": 3,
     "reps": "12-15",
     "desc": 60,
     "m": "quadriceps"
    },
    {
     "id": "Thigh_Abductor",
     "nome": "Cadeira abdutora",
     "series": 3,
     "reps": "15-20",
     "desc": 45,
     "m": "gluteos"
    }
   ]
  }
 ]
};
