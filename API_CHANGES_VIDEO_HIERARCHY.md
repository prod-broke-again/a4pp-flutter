# API Изменения для Иерархической Структуры Видео

## 📋 Обзор

Данный документ описывает необходимые изменения в API для поддержки иерархической структуры категорий видео с подкатегориями до бесконечности.

## 🔧 Необходимые изменения

### 1. Обновить эндпоинт `/api/videos/categories`

**Текущий формат ответа:**
```json
{
  "success": true,
  "data": {
    "categories": [...]
  }
}
```

**Новый формат ответа:**
```json
{
  "success": true,
  "data": {
    "categories": [
      {
        "id": 208,
        "name": "Организационные встречи",
        "slug": "organizatsionnye-vstrechi",
        "description": "<p>Видео из категории...</p>",
        "thumbnail": "https://example.com/thumb.jpg",
        "videos_count": 7,
        "subcategories_count": 0,
        "total_videos_count": 7,
        "created_at": "2025-08-14T17:17:28.000000Z",
        "updated_at": "2025-09-03T19:17:28.000000Z"
      }
    ]
  }
}
```

### 2. Добавить новый эндпоинт `/api/videos/categories/{id}/subcategories`

**Запрос:**
```
GET /api/videos/categories/210/subcategories
```

**Ответ:**
```json
{
  "success": true,
  "data": {
    "categories": [
      {
        "id": 211,
        "name": "Подкатегория 1",
        "slug": "podkategoriya-1",
        "description": "Описание подкатегории",
        "thumbnail": "https://example.com/thumb.jpg",
        "videos_count": 15,
        "subcategories_count": 2,
        "total_videos_count": 25,
        "created_at": "2025-08-14T17:17:28.000000Z",
        "updated_at": "2025-09-03T19:17:28.000000Z"
      }
    ]
  }
}
```

### 3. Обновить эндпоинт `/api/videos` для фильтрации по категориям

**Запрос:**
```
GET /api/videos?category_id=208&page=1&per_page=12&search=поиск
```

**Ответ:**
```json
{
  "success": true,
  "data": {
    "videos": [
      {
        "id": 1,
        "title": "Название видео",
        "slug": "nazvanie-video",
        "description": "Описание видео",
        "thumbnail": "https://example.com/thumb.jpg",
        "video_url": "https://example.com/video.mp4",
        "duration": 1800,
        "views_count": 1250,
        "category": {
          "id": 208,
          "name": "Организационные встречи",
          "slug": "organizatsionnye-vstrechi"
        },
        "author": {
          "id": 1,
          "firstname": "Иван",
          "lastname": "Иванов",
          "avatar": "https://example.com/avatar.jpg"
        },
        "created_at": "2025-08-14T17:17:28.000000Z",
        "updated_at": "2025-09-03T19:17:28.000000Z"
      }
    ],
    "pagination": {
      "current_page": 1,
      "last_page": 3,
      "per_page": 12,
      "total": 25
    }
  }
}
```

## 🗄️ Изменения в базе данных

### Миграция для таблицы `video_categories`

```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('video_categories', function (Blueprint $table) {
            $table->string('thumbnail')->nullable()->after('description');
            $table->integer('videos_count')->default(0)->after('thumbnail');
            $table->integer('subcategories_count')->default(0)->after('videos_count');
            $table->integer('total_videos_count')->default(0)->after('subcategories_count');
        });
    }

    public function down()
    {
        Schema::table('video_categories', function (Blueprint $table) {
            $table->dropColumn(['thumbnail', 'videos_count', 'subcategories_count', 'total_videos_count']);
        });
    }
};
```

## 🎮 Изменения в контроллерах

### VideoCategoryController

```php
<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\VideoCategory;
use Illuminate\Http\Request;

class VideoCategoryController extends Controller
{
    /**
     * Получение корневых категорий видео
     */
    public function index()
    {
        $categories = VideoCategory::whereNull('parent_id')
            ->withCount(['videos', 'subcategories'])
            ->get()
            ->map(function ($category) {
                return [
                    'id' => $category->id,
                    'name' => $category->name,
                    'slug' => $category->slug,
                    'description' => $category->description,
                    'thumbnail' => $category->thumbnail,
                    'videos_count' => $category->videos_count,
                    'subcategories_count' => $category->subcategories_count,
                    'total_videos_count' => $category->total_videos_count,
                    'created_at' => $category->created_at,
                    'updated_at' => $category->updated_at,
                ];
            });

        return response()->json([
            'success' => true,
            'data' => ['categories' => $categories]
        ]);
    }

    /**
     * Получение подкатегорий для конкретной категории
     */
    public function subcategories($id)
    {
        $subcategories = VideoCategory::where('parent_id', $id)
            ->withCount(['videos', 'subcategories'])
            ->get()
            ->map(function ($category) {
                return [
                    'id' => $category->id,
                    'name' => $category->name,
                    'slug' => $category->slug,
                    'description' => $category->description,
                    'thumbnail' => $category->thumbnail,
                    'videos_count' => $category->videos_count,
                    'subcategories_count' => $category->subcategories_count,
                    'total_videos_count' => $category->total_videos_count,
                    'created_at' => $category->created_at,
                    'updated_at' => $category->updated_at,
                ];
            });

        return response()->json([
            'success' => true,
            'data' => ['categories' => $subcategories]
        ]);
    }
}
```

### VideoController

```php
<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Video;
use Illuminate\Http\Request;

class VideoController extends Controller
{
    /**
     * Получение списка видео с фильтрацией
     */
    public function index(Request $request)
    {
        $query = Video::with(['category', 'author']);
        
        // Фильтрация по категории
        if ($request->has('category_id')) {
            $query->where('category_id', $request->category_id);
        }
        
        // Поиск по названию и описанию
        if ($request->has('search') && !empty($request->search)) {
            $query->where(function ($q) use ($request) {
                $q->where('title', 'like', '%' . $request->search . '%')
                  ->orWhere('description', 'like', '%' . $request->search . '%');
            });
        }
        
        // Пагинация
        $perPage = $request->get('per_page', 12);
        $videos = $query->paginate($perPage);
        
        return response()->json([
            'success' => true,
            'data' => [
                'videos' => $videos->items(),
                'pagination' => [
                    'current_page' => $videos->currentPage(),
                    'last_page' => $videos->lastPage(),
                    'per_page' => $videos->perPage(),
                    'total' => $videos->total(),
                ]
            ]
        ]);
    }
}
```

## 🛣️ Маршруты

### routes/api.php

```php
<?php

use App\Http\Controllers\Api\VideoCategoryController;
use App\Http\Controllers\Api\VideoController;

// Категории видео
Route::get('/videos/categories', [VideoCategoryController::class, 'index']);
Route::get('/videos/categories/{id}/subcategories', [VideoCategoryController::class, 'subcategories']);

// Видео с фильтрацией
Route::get('/videos', [VideoController::class, 'index']);
```

## 📊 Модель VideoCategory

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class VideoCategory extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'description',
        'thumbnail',
        'parent_id',
        'videos_count',
        'subcategories_count',
        'total_videos_count',
    ];

    /**
     * Родительская категория
     */
    public function parent(): BelongsTo
    {
        return $this->belongsTo(VideoCategory::class, 'parent_id');
    }

    /**
     * Подкатегории
     */
    public function subcategories(): HasMany
    {
        return $this->hasMany(VideoCategory::class, 'parent_id');
    }

    /**
     * Видео в категории
     */
    public function videos(): HasMany
    {
        return $this->hasMany(Video::class, 'category_id');
    }
}
```

## 🔄 Обновление счетчиков

### Observer для автоматического обновления счетчиков

```php
<?php

namespace App\Observers;

use App\Models\VideoCategory;

class VideoCategoryObserver
{
    public function saved(VideoCategory $category)
    {
        $this->updateCounters($category);
    }

    public function deleted(VideoCategory $category)
    {
        $this->updateCounters($category);
    }

    private function updateCounters(VideoCategory $category)
    {
        // Обновляем счетчики для текущей категории
        $category->update([
            'videos_count' => $category->videos()->count(),
            'subcategories_count' => $category->subcategories()->count(),
            'total_videos_count' => $category->videos()->count() + $category->subcategories()->sum('total_videos_count'),
        ]);

        // Обновляем счетчики для родительской категории
        if ($category->parent_id) {
            $parent = VideoCategory::find($category->parent_id);
            if ($parent) {
                $this->updateCounters($parent);
            }
        }
    }
}
```

## 📝 Регистрация Observer

### AppServiceProvider

```php
<?php

namespace App\Providers;

use App\Models\VideoCategory;
use App\Observers\VideoCategoryObserver;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function boot()
    {
        VideoCategory::observe(VideoCategoryObserver::class);
    }
}
```

## 🎯 Приоритет реализации

1. **Высокий приоритет:**
   - Обновить структуру ответа `/api/videos/categories`
   - Добавить эндпоинт `/api/videos/categories/{id}/subcategories`

2. **Средний приоритет:**
   - Обновить `/api/videos` для поддержки `category_id`
   - Добавить поля в таблицу `video_categories`

3. **Низкий приоритет:**
   - Добавить Observer для автоматического обновления счетчиков
   - Добавить поле `thumbnail` в категории

## ✅ Тестирование

После внесения изменений протестируйте следующие сценарии:

1. **Получение корневых категорий:**
   ```
   GET /api/videos/categories
   ```

2. **Получение подкатегорий:**
   ```
   GET /api/videos/categories/210/subcategories
   ```

3. **Получение видео с фильтрацией:**
   ```
   GET /api/videos?category_id=208&page=1&per_page=12
   ```

4. **Поиск видео:**
   ```
   GET /api/videos?search=поиск&category_id=208
   ```

## 🚀 Развертывание

1. Создайте и выполните миграцию
2. Обновите контроллеры
3. Добавьте новые маршруты
4. Протестируйте API
5. Разверните изменения на продакшене

После внесения этих изменений фронтенд будет корректно работать с иерархической структурой категорий видео!
