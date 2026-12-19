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
     "desc": 90
    },
    {
     "id": "Incline_Dumbbell_Press",
     "nome": "Supino inclinado com halteres",
     "series": 3,
     "reps": "8-12",
     "desc": 90
    },
    {
     "id": "Butterfly",
     "nome": "Crucifixo na máquina",
     "series": 3,
     "reps": "10-12",
     "desc": 60
    },
    {
     "id": "Dumbbell_Shoulder_Press",
     "nome": "Desenvolvimento com halteres",
     "series": 3,
     "reps": "8-12",
     "desc": 90
    },
    {
     "id": "Side_Lateral_Raise",
     "nome": "Elevação lateral",
     "series": 3,
     "reps": "12-15",
     "desc": 60
    },
    {
     "id": "Triceps_Pushdown",
     "nome": "Tríceps na polia",
     "series": 3,
     "reps": "10-12",
     "desc": 60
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
     "desc": 90
    },
    {
     "id": "Bent_Over_Barbell_Row",
     "nome": "Remada curvada com barra",
     "series": 3,
     "reps": "8-10",
     "desc": 90
    },
    {
     "id": "Seated_Cable_Rows",
     "nome": "Remada baixa na polia",
     "series": 3,
     "reps": "10-12",
     "desc": 90
    },
    {
     "id": "Face_Pull",
     "nome": "Face pull",
     "series": 3,
     "reps": "12-15",
     "desc": 60
    },
    {
     "id": "Barbell_Curl",
     "nome": "Rosca direta com barra",
     "series": 3,
     "reps": "8-12",
     "desc": 60
    },
    {
     "id": "Hammer_Curls",
     "nome": "Rosca martelo",
     "series": 3,
     "reps": "10-12",
     "desc": 60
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
     "desc": 120
    },
    {
     "id": "Leg_Press",
     "nome": "Leg press",
     "series": 3,
     "reps": "10-12",
     "desc": 90
    },
    {
     "id": "Romanian_Deadlift",
     "nome": "Levantamento terra romeno",
     "series": 3,
     "reps": "8-10",
     "desc": 90
    },
    {
     "id": "Leg_Extensions",
     "nome": "Cadeira extensora",
     "series": 3,
     "reps": "12-15",
     "desc": 60
    },
    {
     "id": "Lying_Leg_Curls",
     "nome": "Mesa flexora",
     "series": 3,
     "reps": "10-12",
     "desc": 60
    },
    {
     "id": "Standing_Calf_Raises",
     "nome": "Panturrilha em pé",
     "series": 4,
     "reps": "12-15",
     "desc": 45
    },
    {
     "id": "Cable_Crunch",
     "nome": "Abdominal na polia",
     "series": 3,
     "reps": "12-15",
     "desc": 45
    }
   ]
  }
 ],
 "fem": [
  {
   "id": "A",
   "nome": "Glúteos e posterior",
   "ex": [
    {
     "id": "Barbell_Hip_Thrust",
     "nome": "Elevação pélvica com barra",
     "series": 4,
     "reps": "8-12",
     "desc": 90
    },
    {
     "id": "Romanian_Deadlift",
     "nome": "Levantamento terra romeno",
     "series": 3,
     "reps": "8-12",
     "desc": 90
    },
    {
     "id": "Seated_Leg_Curl",
     "nome": "Cadeira flexora",
     "series": 3,
     "reps": "10-12",
     "desc": 60
    },
    {
     "id": "One-Legged_Cable_Kickback",
     "nome": "Coice na polia",
     "series": 3,
     "reps": "12-15",
     "desc": 45
    },
    {
     "id": "Thigh_Abductor",
     "nome": "Cadeira abdutora",
     "series": 3,
     "reps": "15-20",
     "desc": 45
    },
    {
     "id": "Plank",
     "nome": "Prancha",
     "series": 3,
     "reps": "30-45 s",
     "desc": 45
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
     "desc": 60
    },
    {
     "id": "Seated_Cable_Rows",
     "nome": "Remada baixa na polia",
     "series": 3,
     "reps": "10-12",
     "desc": 60
    },
    {
     "id": "Dumbbell_Shoulder_Press",
     "nome": "Desenvolvimento com halteres",
     "series": 3,
     "reps": "10-12",
     "desc": 60
    },
    {
     "id": "Side_Lateral_Raise",
     "nome": "Elevação lateral",
     "series": 3,
     "reps": "12-15",
     "desc": 45
    },
    {
     "id": "Incline_Dumbbell_Press",
     "nome": "Supino inclinado com halteres",
     "series": 3,
     "reps": "10-12",
     "desc": 60
    },
    {
     "id": "Triceps_Pushdown",
     "nome": "Tríceps na polia",
     "series": 3,
     "reps": "12-15",
     "desc": 45
    },
    {
     "id": "Crunches",
     "nome": "Abdominal supra",
     "series": 3,
     "reps": "15-20",
     "desc": 45
    }
   ]
  },
  {
   "id": "C",
   "nome": "Quadríceps e glúteos",
   "ex": [
    {
     "id": "Barbell_Squat",
     "nome": "Agachamento livre",
     "series": 4,
     "reps": "8-12",
     "desc": 120
    },
    {
     "id": "Leg_Press",
     "nome": "Leg press",
     "series": 3,
     "reps": "10-15",
     "desc": 90
    },
    {
     "id": "Split_Squat_with_Dumbbells",
     "nome": "Agachamento búlgaro",
     "series": 3,
     "reps": "10 cada",
     "desc": 60
    },
    {
     "id": "Leg_Extensions",
     "nome": "Cadeira extensora",
     "series": 3,
     "reps": "12-15",
     "desc": 60
    },
    {
     "id": "Goblet_Squat",
     "nome": "Agachamento goblet",
     "series": 3,
     "reps": "12-15",
     "desc": 60
    },
    {
     "id": "Standing_Calf_Raises",
     "nome": "Panturrilha em pé",
     "series": 4,
     "reps": "15-20",
     "desc": 45
    }
   ]
  }
 ]
};
