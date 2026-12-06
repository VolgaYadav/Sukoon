import React, { useState } from 'react';
import {
  Utensils,
  Droplets,
  Plus,
  Sparkles,
  Flame,
  ShieldCheck,
  CheckCircle2,
  Trash2,
  Info,
} from 'lucide-react';
import { useSukoon } from '../../context/SukoonContext';
import { PersonnelStressIntelligenceBanner } from '../../components/welfare/PersonnelStressIntelligenceBanner';

export const NutritionTracker: React.FC = () => {
  const {
    meals,
    addMeal,
    deleteMeal,
    waterLiters,
    addWater,
    activity,
    welfareResult,
    currentUser,
  } = useSukoon();

  const [mealName, setMealName] = useState('');
  const [mealType, setMealType] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('lunch');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbs, setCarbs] = useState('');
  const [fat, setFat] = useState('');
  const [isMessMeal, setIsMessMeal] = useState(true);

  // Targets
  const targetCalories = 2400;
  const targetProtein = 125;
  const targetWater = 3.0;

  const totalCalories = meals.reduce((acc, m) => acc + m.calories, 0);
  const totalProtein = meals.reduce((acc, m) => acc + m.proteinG, 0);
  const totalCarbs = meals.reduce((acc, m) => acc + m.carbsG, 0);
  const totalFat = meals.reduce((acc, m) => acc + m.fatG, 0);

  const handleQuickAddMessThali = (type: 'breakfast' | 'lunch' | 'dinner') => {
    if (type === 'breakfast') {
      addMeal({
        name: 'Troop Mess Breakfast: 3 Boiled Eggs, Dal, 3 Rotis & Fruit',
        mealType: 'breakfast',
        calories: 620,
        proteinG: 34,
        carbsG: 75,
        fatG: 18,
        fiberG: 8,
        isMessMeal: true,
      });
    } else if (type === 'lunch') {
      addMeal({
        name: 'Troop Mess Thali: Paneer / Chicken Curry, Dal, Rice, Salad & Curd',
        mealType: 'lunch',
        calories: 820,
        proteinG: 38,
        carbsG: 105,
        fatG: 24,
        fiberG: 12,
        isMessMeal: true,
      });
    } else {
      addMeal({
        name: 'Troop Mess Dinner: Mixed Vegetable, Dal Makhani, 4 Phulkas & Khichdi',
        mealType: 'dinner',
        calories: 710,
        proteinG: 28,
        carbsG: 95,
        fatG: 20,
        fiberG: 10,
        isMessMeal: true,
      });
    }
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Personnel Stress Intelligence Showcase for Nutrition & Hydration */}
      <PersonnelStressIntelligenceBanner currentTab="food" tabLabel="Hydration & Metabolic Equilibrium" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white flex items-center space-x-2">
            <span>Food, Mess Nutrition &amp; Hydration</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Fueling operational stamina, muscle recovery, and post-duty metabolic balance
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
            Mess Roster: Active
          </span>
        </div>
      </div>

      {/* AI Nutrition Insight Banner */}
      <div className="p-4 rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 flex items-start space-x-3">
        <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-900 dark:text-indigo-300">
            Sukoon AI Nutrition &amp; Hydration Guidance
          </span>
          <p className="text-xs text-indigo-950 dark:text-indigo-200 leading-relaxed">
            &ldquo;Your activity load is approximately 28% above your weekly average today ({activity.steps.toLocaleString()} steps). With 3 recent nocturnal rotations, prioritize an electrolyte recovery beverage, adequate protein ({totalProtein} / {targetProtein}g), and avoid heavy greasy items right before night sentry duty.&rdquo;
          </p>
        </div>
      </div>

      {/* Macro & Hydration Overview Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Calories Card */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="flex justify-between items-center text-xs text-slate-500 mb-1">
            <span className="font-semibold">Daily Calories</span>
            <Flame className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {totalCalories} <span className="text-xs font-normal text-slate-400">/ {targetCalories} kcal</span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full mt-2.5 overflow-hidden">
            <div
              className="bg-amber-500 h-full rounded-full transition-all"
              style={{ width: `${Math.min(100, (totalCalories / targetCalories) * 100)}%` }}
            />
          </div>
          <span className="text-[11px] text-slate-400 mt-1.5 block">
            {targetCalories - totalCalories > 0 ? `${targetCalories - totalCalories} kcal remaining` : 'Target reached'}
          </span>
        </div>

        {/* Protein Card */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="flex justify-between items-center text-xs text-slate-500 mb-1">
            <span className="font-semibold">Protein Intake</span>
            <Utensils className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {totalProtein}g <span className="text-xs font-normal text-slate-400">/ {targetProtein}g</span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full mt-2.5 overflow-hidden">
            <div
              className="bg-indigo-600 h-full rounded-full transition-all"
              style={{ width: `${Math.min(100, (totalProtein / targetProtein) * 100)}%` }}
            />
          </div>
          <span className="text-[11px] text-slate-400 mt-1.5 block">
            Essential for muscle repair after physical drill
          </span>
        </div>

        {/* Water / Hydration Tracker Card */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="flex justify-between items-center text-xs text-slate-500 mb-1">
            <span className="font-semibold">Water Hydration</span>
            <Droplets className="w-4 h-4 text-sky-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {waterLiters.toFixed(1)}L <span className="text-xs font-normal text-slate-400">/ {targetWater.toFixed(1)}L</span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full mt-2.5 overflow-hidden">
            <div
              className="bg-sky-500 h-full rounded-full transition-all"
              style={{ width: `${Math.min(100, (waterLiters / targetWater) * 100)}%` }}
            />
          </div>
          <div className="flex items-center space-x-2 mt-2">
            <button
              onClick={() => addWater(0.25)}
              className="px-2.5 py-1 bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 rounded-lg text-xs font-bold hover:bg-sky-200 transition-colors"
            >
              +250 ml
            </button>
            <button
              onClick={() => addWater(0.5)}
              className="px-2.5 py-1 bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 rounded-lg text-xs font-bold hover:bg-sky-200 transition-colors"
            >
              +500 ml
            </button>
          </div>
        </div>
      </div>

      {/* Quick Add Common Mess Meals */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/60">
        <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2.5">
          Quick Log Standard Mess Meals
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button
            onClick={() => handleQuickAddMessThali('breakfast')}
            className="p-3 text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl hover:border-indigo-500 transition-all text-xs"
          >
            <div className="font-bold text-slate-900 dark:text-white">Mess Breakfast</div>
            <div className="text-[11px] text-slate-500 mt-0.5">3 Eggs, Dal, 3 Rotis, Fruit (620 kcal)</div>
          </button>
          <button
            onClick={() => handleQuickAddMessThali('lunch')}
            className="p-3 text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl hover:border-indigo-500 transition-all text-xs"
          >
            <div className="font-bold text-slate-900 dark:text-white">Mess Thali Lunch</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Curry, Dal, Rice, Salad &amp; Curd (820 kcal)</div>
          </button>
          <button
            onClick={() => handleQuickAddMessThali('dinner')}
            className="p-3 text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl hover:border-indigo-500 transition-all text-xs"
          >
            <div className="font-bold text-slate-900 dark:text-white">Mess Thali Dinner</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Vegetable, Dal Makhani, 4 Phulkas (710 kcal)</div>
          </button>
        </div>
      </div>

      {/* Logged Meals List */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Meals Logged Today
          </h3>
          <span className="text-xs text-slate-500">{meals.length} meals recorded</span>
        </div>

        <div className="space-y-2">
          {meals.map(m => (
            <div
              key={m.id}
              className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-600">
                  <Utensils className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                    <span>{m.name}</span>
                    {m.isMessMeal && (
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        MESS
                      </span>
                    )}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    {m.mealType.toUpperCase()} • {m.time} • Protein: {m.proteinG}g • Carbs: {m.carbsG}g • Fat: {m.fatG}g
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                  {m.calories} kcal
                </span>
                <button
                  onClick={() => deleteMeal(m.id)}
                  className="p-1 text-slate-400 hover:text-rose-600 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Manual Custom Meal Logger */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-3">
        <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
          Add Custom Meal / Snack
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs">
          <input
            type="text"
            value={mealName}
            onChange={e => setMealName(e.target.value)}
            placeholder="Food or meal name..."
            className="sm:col-span-2 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
          />
          <select
            value={mealType}
            onChange={e => setMealType(e.target.value as any)}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
          >
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="dinner">Dinner</option>
            <option value="snack">Snack</option>
          </select>
          <input
            type="number"
            value={calories}
            onChange={e => setCalories(e.target.value)}
            placeholder="Calories (kcal)..."
            className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
          />
          <button
            onClick={() => {
              if (mealName.trim() && calories) {
                addMeal({
                  name: mealName.trim(),
                  mealType,
                  calories: Number(calories),
                  proteinG: protein ? Number(protein) : 15,
                  carbsG: carbs ? Number(carbs) : 40,
                  fatG: fat ? Number(fat) : 10,
                  fiberG: 5,
                  isMessMeal,
                });
                setMealName('');
                setCalories('');
                setProtein('');
              }
            }}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-sky-500 text-white rounded-xl font-bold"
          >
            + Add Meal
          </button>
        </div>
      </div>
    </div>
  );
};
