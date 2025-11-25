# API Документация для мобильного приложения

## Обзор

API построено на Laravel Sanctum для аутентификации и следует RESTful принципам. Все ответы возвращаются в JSON формате.

## Базовый URL

```
https://beta.appp-psy.ru/api
```

## Аутентификация

API использует Laravel Sanctum для аутентификации. После успешного входа или регистрации возвращается токен, который нужно передавать в заголовке `Authorization: Bearer {token}`.

## Стандартный формат ответов

### Успешный ответ
```json
{
    "success": true,
    "message": "Описание операции",
    "data": {
        // Данные ответа
    }
}
```

### Ответ с ошибкой
```json
{
    "success": false,
    "message": "Описание ошибки",
    "errors": {
        // Детали ошибок валидации (если есть)
    }
}
```

## Коды состояния HTTP

- `200` - Успешно
- `201` - Создано
- `400` - Неверный запрос
- `401` - Не авторизован
- `403` - Доступ запрещен
- `404` - Не найдено
- `422` - Ошибка валидации
- `500` - Внутренняя ошибка сервера

## Эндпоинты

### Аутентификация

#### POST /api/auth/register
Регистрация нового пользователя.

**Тело запроса:**
```json
{
    "firstname": "Иван",
    "lastname": "Иванов",
    "email": "ivan@example.com",
    "password": "password123",
    "password_confirmation": "password123",
    "phone": "+7 (999) 123-45-67"
}
```

**Ответ:**
```json
{
    "success": true,
    "message": "Пользователь успешно зарегистрирован",
    "data": {
        "user": {
            "id": 1,
            "firstname": "Иван",
            "lastname": "Иванов",
            "email": "ivan@example.com",
            "phone": "+7 (999) 123-45-67",
            "bio": null,
            "avatar": "https://beta.appp-psy.ru/storage/avatars/avatar.jpg",
            "balance": 0.00,
            "formatted_balance": "0,00 ₽",
            "email_verified_at": null,
            "auto": false,
            "psy_lance": false,
            "notification_preferences": null,
            "last_notification_read_at": null,
            "role": {
                "name": "Пользователь",
                "color": "#6B7280"
            },
            "created_at": "2025-09-10T10:00:00.000000Z",
            "updated_at": "2025-09-10T10:00:00.000000Z"
        },
        "token": "1|abcdef123456..."
    }
}
```

#### POST /api/auth/login
Вход в систему.

**Тело запроса:**
```json
{
    "email": "ivan@example.com",
    "password": "password123"
}
```

**Ответ:** Аналогичен регистрации.

#### POST /api/auth/logout
Выход из системы. Требует аутентификации.

**Заголовки:**
```
Authorization: Bearer {token}
```

**Ответ:**
```json
{
    "success": true,
    "message": "Успешный выход из системы"
}
```

#### GET /api/auth/me
Получить данные текущего пользователя. Требует аутентификации.

**Заголовки:**
```
Authorization: Bearer {token}
```

**Ответ:**
```json
{
    "success": true,
    "data": {
        "id": 1,
        "firstname": "Иван",
        "lastname": "Иванов",
        "email": "ivan@example.com",
        "phone": "+7 (999) 123-45-67",
        "bio": "О себе...",
        "avatar": "https://beta.appp-psy.ru/storage/avatars/avatar.jpg",
        "balance": 1000.00,
        "formatted_balance": "1 000,00 ₽",
        "email_verified_at": "2025-09-10T10:00:00.000000Z",
        "auto": false,
        "psy_lance": true,
        "notification_preferences": {
            "email": true,
            "push": true
        },
        "last_notification_read_at": "2025-09-10T10:00:00.000000Z",
        "role": {
            "name": "Пользователь",
            "color": "#6B7280"
        },
        "created_at": "2025-09-10T10:00:00.000000Z",
        "updated_at": "2025-09-10T10:00:00.000000Z"
    }
}
```

#### POST /api/auth/forgot-password
Запрос на восстановление пароля.

**Тело запроса:**
```json
{
    "email": "ivan@example.com"
}
```

**Ответ:**
```json
{
    "success": true,
    "message": "Ссылка для восстановления пароля отправлена на email"
}
```

#### POST /api/auth/refresh
Обновить токен. Требует аутентификации.

**Заголовки:**
```
Authorization: Bearer {token}
```

**Ответ:**
```json
{
    "success": true,
    "message": "Токен обновлен",
    "data": {
        "token": "2|newtoken123456..."
    }
}
```

### Профиль пользователя

#### GET /api/profile
Получить полный профиль пользователя с дополнительными данными. Требует аутентификации.

**Заголовки:**
```
Authorization: Bearer {token}
```

**Параметры запроса:**
- `page` (int, optional) - Номер страницы для пагинации (по умолчанию: 1)

**Ответ:**
```json
{
    "success": true,
    "data": {
        "user": {
            "id": 1,
            "firstname": "Иван",
            "lastname": "Иванов",
            "email": "ivan@example.com",
            "phone": "+7 (999) 123-45-67",
            "bio": "О себе...",
            "avatar": "https://beta.appp-psy.ru/storage/avatars/avatar.jpg",
            "balance": 1000.00,
            "formatted_balance": "1 000,00 ₽",
            "email_verified_at": "2025-09-10T10:00:00.000000Z",
            "auto": false,
            "psy_lance": true,
            "notification_preferences": {
                "email": true,
                "push": true
            },
            "last_notification_read_at": "2025-09-10T10:00:00.000000Z",
            "role": {
                "name": "Пользователь",
                "color": "#6B7280"
            },
            "created_at": "2025-09-10T10:00:00.000000Z",
            "updated_at": "2025-09-10T10:00:00.000000Z"
        },
        "subscription_status": {
            "isActive": true,
            "level": 2,
            "productName": "Премиум подписка",
            "expiresAt": "2025-10-10T10:00:00.000000Z",
            "auto": false,
            "subscription": {
                "id": 1,
                "expires_at": "2025-10-10T10:00:00.000000Z",
                "status": "active",
                "amount": "1000.00"
            },
            "product": {
                "id": 1,
                "name": "Премиум подписка",
                "level": 2,
                "features": ["Доступ к клубам", "Видео поток"]
            }
        },
        "products": [
            {
                "id": 1,
                "name": "Пробная подписка (1 месяц)",
                "slug": "probnaia-podpiska-1-mesiac",
                "description": "Пробный доступ на месяц всего за 1 рубль",
                "price": "1.00",
                "currency": "RUB",
                "duration_days": 30,
                "level": 1,
                "features": ["Доступ к 15 видеоматериалам", "Участие в 3 встречах", "Расширенная поддержка"],
                "is_active": true,
                "is_trial": true,
                "trial_days": 30
            }
        ],
        "has_used_free_trial": false,
        "transactions": {
            "data": [
                {
                    "id": 1,
                    "type": "credit",
                    "amount": "1000.00",
                    "currency": null,
                    "description": "Пополнение баланса",
                    "status": "completed",
                    "related_type": null,
                    "related_id": null,
                    "related_name": null,
                    "related_slug": null,
                    "created_at": "2025-09-10T10:00:00.000000Z",
                    "updated_at": "2025-09-10T10:00:00.000000Z"
                }
            ],
            "current_page": 1,
            "last_page": 5,
            "per_page": 15,
            "total": 75
        },
        "favorites": {
            "data": [
                {
                    "id": 1,
                    "favorable_id": 5,
                    "favorable_type": "App\\Models\\Club",
                    "favorable": {
                        "id": 5,
                        "name": "Клуб психологов",
                        "slug": "club-psychologists",
                        "type": "Club"
                    },
                    "created_at": "2025-09-10T10:00:00.000000Z",
                    "updated_at": "2025-09-10T10:00:00.000000Z"
                }
            ],
            "current_page": 1,
            "last_page": 3,
            "per_page": 15,
            "total": 45
        },
        "notifications": [
            // Уведомления
        ],
        "unread_notifications_count": 3,
        "notification_preferences": {
            "email": true,
            "push": true
        }
    }
}
```

#### PUT /api/profile
Обновить профиль пользователя. Требует аутентификации.

**Заголовки:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Тело запроса:**
```json
{
    "firstname": "Иван",
    "lastname": "Иванов",
    "phone": "+7 (999) 123-45-67",
    "bio": "О себе...",
    "auto": false,
    "psy_lance": true,
    "notification_preferences": {
        "email": true,
        "push": false
    }
}
```

**Ответ:**
```json
{
    "success": true,
    "message": "Профиль успешно обновлен",
    "data": {
        // Обновленные данные пользователя
    }
}
```

#### POST /api/profile/avatar
Загрузить аватар. Требует аутентификации.

**Заголовки:**
```
Authorization: Bearer {token}
Content-Type: multipart/form-data
```

**Тело запроса:**
- `avatar` (file) - Изображение аватара (jpeg, png, jpg, gif, max 2MB)

**Ответ:**
```json
{
    "success": true,
    "message": "Аватар успешно загружен",
    "data": {
        "avatar_url": "https://a4pp.test/storage/avatars/avatar.jpg"
    }
}
```

#### DELETE /api/profile/avatar
Удалить аватар. Требует аутентификации.

**Заголовки:**
```
Authorization: Bearer {token}
```

**Ответ:**
```json
{
    "success": true,
    "message": "Аватар успешно удален"
}
```

#### POST /api/profile/change-password
Сменить пароль. Требует аутентификации.

**Заголовки:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Тело запроса:**
```json
{
    "current_password": "oldpassword123",
    "password": "newpassword123",
    "password_confirmation": "newpassword123"
}
```

**Ответ:**
```json
{
    "success": true,
    "message": "Пароль успешно изменен"
}
```

#### GET /api/profile/transactions
Получить транзакции пользователя. Требует аутентификации.

**Заголовки:**
```
Authorization: Bearer {token}
```

**Параметры запроса:**
- `page` (int, optional) - Номер страницы (по умолчанию: 1)
- `per_page` (int, optional) - Количество записей на странице (по умолчанию: 15)

**Ответ:**
```json
{
    "success": true,
    "data": {
        "transactions": [
            {
                "id": 1,
                "type": "credit",
                "amount": 1000.00,
                "currency": "RUB",
                "description": "Пополнение баланса",
                "status": "completed",
                "related_type": null,
                "related_id": null,
                "related_name": null,
                "related_slug": null,
                "created_at": "2025-09-10T10:00:00.000000Z",
                "updated_at": "2025-09-10T10:00:00.000000Z"
            }
        ],
        "pagination": {
            "current_page": 1,
            "last_page": 5,
            "per_page": 15,
            "total": 75,
            "from": 1,
            "to": 15
        }
    }
}
```

#### GET /api/profile/favorites
Получить избранное пользователя. Требует аутентификации.

**Заголовки:**
```
Authorization: Bearer {token}
```

**Параметры запроса:**
- `page` (int, optional) - Номер страницы (по умолчанию: 1)
- `per_page` (int, optional) - Количество записей на странице (по умолчанию: 15)

**Ответ:**
```json
{
    "success": true,
    "data": {
        "favorites": [
            {
                "id": 1,
                "favorable_id": 5,
                "favorable_type": "App\\Models\\Club",
                "favorable": {
                    "id": 5,
                    "name": "Клуб психологов",
                    "slug": "club-psychologists",
                    "type": "Club"
                },
                "created_at": "2025-09-10T10:00:00.000000Z",
                "updated_at": "2025-09-10T10:00:00.000000Z"
            }
        ],
        "pagination": {
            "current_page": 1,
            "last_page": 3,
            "per_page": 15,
            "total": 45,
            "from": 1,
            "to": 15
        }
    }
}
```

#### GET /api/profile/subscriptions
Получить подписки пользователя. Требует аутентификации.

**Заголовки:**
```
Authorization: Bearer {token}
```

**Параметры запроса:**
- `page` (int, optional) - Номер страницы (по умолчанию: 1)
- `per_page` (int, optional) - Количество записей на странице (по умолчанию: 15)

**Ответ:**
```json
{
    "success": true,
    "data": {
        "subscriptions": [
            {
                "id": 1,
                "status": "active",
                "amount": 1000.00,
                "currency": "RUB",
                "starts_at": "2025-09-10T10:00:00.000000Z",
                "expires_at": "2025-10-10T10:00:00.000000Z",
                "trial_ends_at": null,
                "product": {
                    "id": 1,
                    "name": "Премиум подписка",
                    "slug": "premium-subscription",
                    "level": 2,
                    "features": ["Доступ к клубам", "Видео поток"]
                },
                "created_at": "2025-09-10T10:00:00.000000Z",
                "updated_at": "2025-09-10T10:00:00.000000Z"
            }
        ],
        "pagination": {
            "current_page": 1,
            "last_page": 2,
            "per_page": 15,
            "total": 25,
            "from": 1,
            "to": 15
        }
    }
}
```

## Коды ошибок

- `200` - Успешно
- `201` - Создано
- `400` - Неверный запрос
- `401` - Не авторизован
- `403` - Доступ запрещен
- `404` - Не найдено
- `422` - Ошибка валидации
- `500` - Внутренняя ошибка сервера

## Примеры использования

### Регистрация и вход

```javascript
// Регистрация
const registerResponse = await fetch('https://beta.appp-psy.ru/api/auth/register', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
    body: JSON.stringify({
        firstname: 'Иван',
        lastname: 'Иванов',
        email: 'ivan@example.com',
        password: 'password123',
        password_confirmation: 'password123',
        phone: '+7 (999) 123-45-67'
    })
});

const registerData = await registerResponse.json();
const token = registerData.data.token;

// Сохранение токена для последующих запросов
localStorage.setItem('auth_token', token);
```

### Получение профиля

```javascript
const token = localStorage.getItem('auth_token');

const profileResponse = await fetch('https://beta.appp-psy.ru/api/profile', {
    method: 'GET',
    headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json',
    }
});

const profileData = await profileResponse.json();
console.log(profileData.data.user);
```

### Обновление профиля

```javascript
const token = localStorage.getItem('auth_token');

const updateResponse = await fetch('https://beta.appp-psy.ru/api/profile', {
    method: 'PUT',
    headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
    body: JSON.stringify({
        firstname: 'Иван',
        lastname: 'Петров',
        bio: 'Новая биография'
    })
});

const updateData = await updateResponse.json();
```

### Работа с избранным

```javascript
// Добавить в избранное
const addToFavorites = async (favorableId, favorableType) => {
    const token = localStorage.getItem('auth_token');
    
    const response = await fetch('https://beta.appp-psy.ru/api/favorites/toggle', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        },
        body: JSON.stringify({
            favorable_id: favorableId,
            favorable_type: favorableType
        })
    });
    
    return await response.json();
};

// Получить избранное
const getFavorites = async () => {
    const token = localStorage.getItem('auth_token');
    
    const response = await fetch('https://beta.appp-psy.ru/api/favorites', {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json',
        }
    });
    
    return await response.json();
};
```

### Работа с лайками

```javascript
// Поставить лайк
const toggleLike = async (likeableId, likeableType, type = 'like') => {
    const token = localStorage.getItem('auth_token');
    
    const response = await fetch('https://beta.appp-psy.ru/api/likes/toggle', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        },
        body: JSON.stringify({
            likeable_id: likeableId,
            likeable_type: likeableType,
            type: type
        })
    });
    
    return await response.json();
};
```

## Безопасность

1. Все защищенные эндпоинты требуют валидный токен в заголовке `Authorization`
2. Токены имеют срок действия (настраивается в config/sanctum.php)
3. При выходе из системы токен удаляется
4. Все входящие данные валидируются
5. CSRF защита отключена для API (только для мобильных приложений)

## Курсы

### GET /api/courses
Получить список курсов.

**Параметры запроса:**
- `page` (int, optional) - Номер страницы (по умолчанию: 1)
- `per_page` (int, optional) - Количество записей на странице (по умолчанию: 15, максимум: 100)
- `search` (string, optional) - Поиск по названию и описанию
- `category_id` (int, optional) - Фильтр по категории
- `status` (string, optional) - Фильтр по статусу (draft, published, completed, cancelled)
- `sort` (string, optional) - Сортировка (title, created_at, published_at, sort_order)
- `order` (string, optional) - Порядок сортировки (asc, desc)

**Ответ:**
```json
{
    "success": true,
    "data": {
        "courses": [
            {
                "id": 1,
                "title": "Основы психологии",
                "slug": "osnovy-psihologii",
                "description": "Краткое описание курса",
                "short_description": "Очень краткое описание",
                "text": "Полное описание курса...",
                "image": "https://beta.appp-psy.ru/storage/courses/image.jpg",
                "max_participants": 50,
                "status": "published",
                "status_label": "Опубликован",
                "published_at": "2025-09-10T10:00:00.000000Z",
                "formatted_published_at": "10.09.2025 10:00",
                "sort_order": 1,
                "meta_title": "SEO заголовок",
                "meta_description": "SEO описание",
                "zoom_link": "https://zoom.us/j/123456789",
                "materials_folder_url": "https://disk.yandex.ru/d/abc123",
                "auto_materials": true,
                "product_level": 2,
                "is_hidden": false,
                "author": {
                    "id": 1,
                    "firstname": "Иван",
                    "lastname": "Иванов",
                    "avatar": "https://beta.appp-psy.ru/storage/avatars/avatar.jpg"
                },
                "category": {
                    "id": 1,
                    "name": "Психология",
                    "slug": "psihologiya"
                },
                "participants_count": 25,
                "is_favorited_by_user": false,
                "likes_count": 15,
                "is_liked": false,
                "created_at": "2025-09-10T10:00:00.000000Z",
                "updated_at": "2025-09-10T10:00:00.000000Z"
            }
        ],
        "pagination": {
            "current_page": 1,
            "last_page": 5,
            "per_page": 15,
            "total": 75,
            "from": 1,
            "to": 15
        },
        "user": {
            "subscription_level": 2,
            "permissions": ["view_courses", "join_courses"]
        }
    }
}
```

### GET /api/courses/{slug}
Получить конкретный курс.

**Ответ:** Аналогичен элементу из списка курсов с дополнительными полями:
```json
{
    "success": true,
    "data": {
        "course": {
            // Данные курса как в списке
            "contents": [
                {
                    "id": 1,
                    "title": "Урок 1: Введение",
                    "type": "video",
                    "sort_order": 1,
                    "is_published": true
                }
            ]
        },
        "can_access": true,
        "user": {
            "subscription_level": 2,
            "permissions": ["view_courses", "join_courses"]
        }
    }
}
```

### GET /api/courses/categories
Получить категории курсов.

**Ответ:**
```json
{
    "success": true,
    "data": {
        "categories": [
            {
                "id": 1,
                "name": "Психология",
                "slug": "psihologiya",
                "courses_count": 15
            }
        ]
    }
}
```

### POST /api/courses/{slug}/donate
Донат в курс. Требует аутентификации.

**Заголовки:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Тело запроса:**
```json
{
    "amount": 1000.00
}
```

**Ответ:**
```json
{
    "success": true,
    "message": "Донат успешно отправлен",
    "data": {
        "new_balance": 5000.00,
        "formatted_balance": "5 000,00 ₽",
        "transaction_id": 123
    }
}
```

## Клубы

### GET /api/clubs
Получить список клубов.

**Параметры запроса:**
- `page` (int, optional) - Номер страницы (по умолчанию: 1)
- `per_page` (int, optional) - Количество записей на странице (по умолчанию: 15, максимум: 100)
- `search` (string, optional) - Поиск по названию и описанию
- `status` (string, optional) - Фильтр по статусу (active, inactive)
- `sort` (string, optional) - Сортировка (name, created_at, current_donations)
- `order` (string, optional) - Порядок сортировки (asc, desc)

**Ответ:**
```json
{
    "success": true,
    "data": {
        "clubs": [
            {
                "id": 1,
                "name": "Клуб психологов",
                "slug": "club-psychologists",
                "description": "Описание клуба",
                "image": "https://beta.appp-psy.ru/storage/clubs/image.jpg",
                "zoom_link": "https://zoom.us/j/123456789",
                "materials_folder_url": "https://disk.yandex.ru/d/abc123",
                "auto_materials": true,
                "current_donations": 5000.00,
                "formatted_current_donations": "5 000,00 ₽",
                "status": "active",
                "product_level": 2,
                "owner": {
                    "id": 1,
                    "firstname": "Иван",
                    "lastname": "Иванов",
                    "avatar": "https://beta.appp-psy.ru/storage/avatars/avatar.jpg"
                },
                "participants_count": 25,
                "is_favorited_by_user": false,
                "likes_count": 15,
                "is_liked": false,
                "created_at": "2025-09-10T10:00:00.000000Z",
                "updated_at": "2025-09-10T10:00:00.000000Z"
            }
        ],
        "pagination": {
            "current_page": 1,
            "last_page": 3,
            "per_page": 15,
            "total": 45,
            "from": 1,
            "to": 15
        },
        "user": {
            "subscription_level": 2,
            "permissions": ["view_clubs", "join_clubs"]
        }
    }
}
```

### GET /api/clubs/{slug}
Получить конкретный клуб.

**Ответ:** Аналогичен элементу из списка клубов с дополнительными полями:
```json
{
    "success": true,
    "data": {
        "club": {
            // Данные клуба как в списке
        },
        "user": {
            "is_member": false,
            "can_join": true,
            "can_modify": false,
            "subscription_level": 2,
            "permissions": ["view_clubs", "join_clubs"]
        }
    }
}
```

### POST /api/clubs/{slug}/join
Присоединиться к клубу. Требует аутентификации.

**Заголовки:**
```
Authorization: Bearer {token}
```

**Ответ:**
```json
{
    "success": true,
    "message": "Вы успешно присоединились к клубу",
    "data": {
        "is_member": true
    }
}
```

### POST /api/clubs/{slug}/leave
Покинуть клуб. Требует аутентификации.

**Заголовки:**
```
Authorization: Bearer {token}
```

**Ответ:**
```json
{
    "success": true,
    "message": "Вы успешно покинули клуб",
    "data": {
        "is_member": false
    }
}
```

### POST /api/clubs/{slug}/donate
Донат в клуб. Требует аутентификации.

**Заголовки:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Тело запроса:**
```json
{
    "amount": 1000.00
}
```

**Ответ:**
```json
{
    "success": true,
    "message": "Донат успешно отправлен",
    "data": {
        "new_balance": 5000.00,
        "formatted_balance": "5 000,00 ₽",
        "transaction_id": 123
    }
}
```

## Встречи

### GET /api/meetings
Получить список встреч.

**Параметры запроса:**
- `page` (int, optional) - Номер страницы (по умолчанию: 1)
- `per_page` (int, optional) - Количество записей на странице (по умолчанию: 15, максимум: 100)
- `search` (string, optional) - Поиск по названию и описанию
- `category_id` (int, optional) - Фильтр по категории
- `status` (string, optional) - Фильтр по статусу (draft, published, completed, cancelled)
- `format` (string, optional) - Фильтр по формату (online, offline, hybrid)
- `date_from` (date, optional) - Фильтр по дате начала
- `date_to` (date, optional) - Фильтр по дате окончания
- `sort` (string, optional) - Сортировка (name, date, created_at)
- `order` (string, optional) - Порядок сортировки (asc, desc)

**Ответ:**
```json
{
    "success": true,
    "data": {
        "meetings": [
            {
                "id": 1,
                "name": "Еженедельная встреча психологов",
                "slug": "ezhenedelnaya-vstrecha-psihologov",
                "description": "Описание встречи",
                "image": "https://beta.appp-psy.ru/storage/meetings/image.jpg",
                "date": "2025-09-15",
                "formatted_date": "15.09.2025",
                "start_time": "19:00:00",
                "end_time": "21:00:00",
                "formatted_start_time": "19:00",
                "formatted_end_time": "21:00",
                "duration": "2ч 0м",
                "format": "online",
                "format_label": "Онлайн",
                "platform": "Zoom",
                "join_url": "https://zoom.us/j/123456789",
                "location": null,
                "max_participants": 50,
                "status": "published",
                "status_label": "Опубликована",
                "notes": "Дополнительные заметки",
                "organizer": {
                    "id": 1,
                    "firstname": "Иван",
                    "lastname": "Иванов",
                    "avatar": "https://beta.appp-psy.ru/storage/avatars/avatar.jpg"
                },
                "category": {
                    "id": 1,
                    "name": "Психология",
                    "slug": "psihologiya"
                },
                "participants_count": 25,
                "comments_count": 5,
                "is_upcoming": true,
                "is_past": false,
                "is_today": false,
                "is_organizer": false,
                "is_favorited_by_user": false,
                "likes_count": 15,
                "is_liked": false,
                "created_at": "2025-09-10T10:00:00.000000Z",
                "updated_at": "2025-09-10T10:00:00.000000Z"
            }
        ],
        "pagination": {
            "current_page": 1,
            "last_page": 5,
            "per_page": 15,
            "total": 75,
            "from": 1,
            "to": 15
        },
        "user": {
            "subscription_level": 2,
            "permissions": ["view_meetings", "join_meetings"]
        }
    }
}
```

### GET /api/meetings/{slug}
Получить конкретную встречу.

**Ответ:** Аналогичен элементу из списка встреч с дополнительными полями:
```json
{
    "success": true,
    "data": {
        "meeting": {
            // Данные встречи как в списке
        },
        "comments": [
            {
                "id": 1,
                "content": "Отличная встреча!",
                "user": {
                    "id": 1,
                    "firstname": "Иван",
                    "lastname": "Иванов",
                    "avatar": "https://beta.appp-psy.ru/storage/avatars/avatar.jpg"
                },
                "created_at": "2025-09-10T10:00:00.000000Z"
            }
        ],
        "is_registered": false,
        "is_admin": false,
        "user": {
            "subscription_level": 2,
            "permissions": ["view_meetings", "join_meetings"]
        }
    }
}
```

### POST /api/meetings/{slug}/register
Зарегистрироваться на встречу. Требует аутентификации.

**Заголовки:**
```
Authorization: Bearer {token}
```

**Ответ:**
```json
{
    "success": true,
    "message": "Вы успешно зарегистрировались на встречу!",
    "data": {
        "is_registered": true
    }
}
```

### DELETE /api/meetings/{slug}/unregister
Отменить регистрацию на встречу. Требует аутентификации.

**Заголовки:**
```
Authorization: Bearer {token}
```

**Ответ:**
```json
{
    "success": true,
    "message": "Вы отменили регистрацию на встречу",
    "data": {
        "is_registered": false
    }
}
```

### POST /api/meetings/{slug}/donate
Донат во встречу. Требует аутентификации.

**Заголовки:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Тело запроса:**
```json
{
    "amount": 1000.00
}
```

**Ответ:**
```json
{
    "success": true,
    "message": "Донат успешно отправлен",
    "data": {
        "new_balance": 5000.00,
        "formatted_balance": "5 000,00 ₽",
        "transaction_id": 123
    }
}
```

### Видеотека

#### GET /api/videos
Получить список видео с фильтрацией и поиском.

**Параметры запроса:**
- `page` (int, optional) - Номер страницы (по умолчанию: 1)
- `per_page` (int, optional) - Количество записей на странице (по умолчанию: 15, максимум: 100)
- `search` (string, optional) - Поисковый запрос
- `video_folder_id` (int, optional) - ID категории видео
- `is_free` (boolean, optional) - Только бесплатные видео
- `sort_by` (string, optional) - Поле сортировки (created_at, published_at, title, view_count, sort_order)
- `sort_direction` (string, optional) - Направление сортировки (asc, desc)

**Ответ:**
```json
{
    "success": true,
    "data": {
        "videos": [
            {
                "id": 1,
                "title": "Название видео",
                "slug": "video-slug",
                "description": "Описание видео",
                "video_url": null,
                "thumbnail_url": "https://example.com/thumb.jpg",
                "duration_minutes": 45,
                "formatted_duration": "45 мин",
                "view_count": 150,
                "is_free": false,
                "can_watch": false,
                "video_folder": {
                    "id": 1,
                    "name": "Категория",
                    "slug": "category-slug"
                },
                "published_at": "2024-01-15T10:00:00Z"
            }
        ],
        "pagination": {
            "current_page": 1,
            "last_page": 5,
            "per_page": 15,
            "total": 75,
            "from": 1,
            "to": 15
        },
        "user": {
            "subscription_level": 1,
            "permissions": ["watch_free_videos"]
        }
    }
}
```

#### GET /api/videos/categories
Получить список категорий видео.

**Ответ:**
```json
{
    "success": true,
    "data": {
        "categories": [
            {
                "id": 1,
                "name": "Когнитивно-поведенческая терапия",
                "slug": "kognitivno-povedencheskaya-terapiya",
                "description": "Описание категории",
                "videos_count": 25,
                "subcategories_count": 3,
                "total_videos_count": 45
            }
        ]
    }
}
```

#### GET /api/videos/category/{categorySlug}
Получить видео конкретной категории.

#### GET /api/videos/category/{categorySlug}/subcategory/{subcategorySlug}
Получить видео конкретной подкатегории.

#### GET /api/videos/{slug}
Получить конкретное видео.

**Ответ:**
```json
{
    "success": true,
    "data": {
        "video": {
            "id": 1,
            "title": "Название видео",
            "video_url": "https://kinescope.io/video-id",
            "can_watch": true
        },
        "can_watch": true,
        "user": {
            "subscription_level": 2,
            "permissions": ["watch_premium_videos"]
        }
    }
}
```

#### POST /api/videos/{slug}/like
Лайк видео. Требует аутентификации.

**Заголовки:**
```
Authorization: Bearer {token}
```

**Ответ:**
```json
{
    "success": true,
    "message": "Лайк поставлен",
    "data": {
        "is_liked": true,
        "is_disliked": false,
        "likes_count": 15,
        "dislikes_count": 2
    }
}
```

#### POST /api/videos/{slug}/dislike
Дизлайк видео. Требует аутентификации.

#### POST /api/videos/{slug}/views
Увеличить счетчик просмотров. Требует аутентификации.

#### GET /api/videos/{slug}/folder-videos
Получить все видео из папки для навигации. Требует аутентификации.

#### GET /api/videos/{slug}/next
Получить следующее видео в папке. Требует аутентификации.

#### GET /api/videos/{slug}/previous
Получить предыдущее видео в папке. Требует аутентификации.

### Подписки

#### GET /api/subscriptions/products
Получить доступные продукты для подписки.

**Ответ:**
```json
{
    "success": true,
    "data": {
        "products": [
            {
                "id": 1,
                "name": "Базовый",
                "description": "Базовая подписка",
                "price": 1500,
                "formatted_price": "1 500 ₽",
                "level": 1,
                "features": ["Доступ к базовым видео", "Участие в клубах"],
                "can_subscribe": true,
                "can_afford": true
            }
        ]
    }
}
```

#### GET /api/subscriptions/pricing/{productId}
Получить цены для разных сроков подписки.

#### GET /api/subscriptions
Получить подписки пользователя. Требует аутентификации.

#### GET /api/subscriptions/current
Получить текущую активную подписку. Требует аутентификации.

#### POST /api/subscriptions/purchase
Купить подписку. Требует аутентификации.

**Тело запроса:**
```json
{
    "product_id": 1,
    "duration_months": 3
}
```

#### POST /api/subscriptions/activate-trial
Активировать пробную подписку. Требует аутентификации.

### Баланс

#### GET /api/balance/current
Получить текущий баланс пользователя. Требует аутентификации.

**Ответ:**
```json
{
    "success": true,
    "data": {
        "balance": 5000.00,
        "formatted_balance": "5 000,00 ₽",
        "currency": "RUB"
    }
}
```

#### GET /api/balance/transactions
Получить историю транзакций. Требует аутентификации.

**Параметры запроса:**
- `page` (int, optional) - Номер страницы
- `per_page` (int, optional) - Количество записей на странице
- `type` (string, optional) - Тип транзакции (credit, debit)
- `date_from` (string, optional) - Дата от (Y-m-d)
- `date_to` (string, optional) - Дата до (Y-m-d)

#### POST /api/balance/topup
Пополнить баланс. Требует аутентификации.

**Тело запроса:**
```json
{
    "amount": 1000.00,
    "success_url": "https://example.com/success",
    "fail_url": "https://example.com/fail"
}
```

**Ответ:**
```json
{
    "success": true,
    "message": "Платеж инициирован",
    "data": {
        "payment_url": "https://auth.robokassa.ru/...",
        "amount": 1000.00,
        "formatted_amount": "1 000,00 ₽"
    }
}
```

#### GET /api/balance/payment-methods
Получить доступные способы оплаты. Требует аутентификации.

### Поиск

#### GET /api/search/global
Глобальный поиск по всему контенту.

**Параметры запроса:**
- `query` (string, required) - Поисковый запрос
- `per_page` (int, optional) - Количество записей на категорию (по умолчанию: 15)

**Ответ:**
```json
{
    "success": true,
    "data": {
        "query": "психотерапия",
        "total_results": 25,
        "results": {
            "videos": [...],
            "courses": [...],
            "clubs": [...],
            "meetings": [...],
            "news": [...],
            "blog": [...]
        },
        "user": {
            "subscription_level": 1,
            "permissions": ["watch_free_videos"]
        }
    }
}
```

#### GET /api/search/suggestions
Автодополнение для поиска.

**Параметры запроса:**
- `query` (string, required) - Начало поискового запроса (минимум 2 символа)

**Ответ:**
```json
{
    "success": true,
    "data": {
        "query": "пси",
        "suggestions": [
            "Психотерапия",
            "Психология",
            "Психоанализ"
        ]
    }
}
```

#### GET /api/search/videos
Поиск по видео.

#### GET /api/search/courses
Поиск по курсам.

#### GET /api/search/clubs
Поиск по клубам.

#### GET /api/search/meetings
Поиск по встречам.

#### GET /api/search/news
Поиск по новостям.

#### GET /api/search/blog
Поиск по блогу.

### Уведомления
- `GET /api/notifications` - Получить уведомления
- `PUT /api/notifications/{id}/read` - Отметить уведомление как прочитанное
- `PUT /api/notifications/read-all` - Отметить все уведомления как прочитанные

### Новости

#### GET /api/news
Получить список новостей.

**Параметры запроса:**
- `page` (int, optional) - Номер страницы (по умолчанию: 1)
- `per_page` (int, optional) - Количество записей на странице (по умолчанию: 15, максимум: 100)
- `type` (string, optional) - Фильтр по типу новости (announcement, update, event, general)
- `priority` (string, optional) - Фильтр по приоритету (low, normal, high, urgent)
- `featured` (boolean, optional) - Показать только рекомендуемые новости
- `pinned` (boolean, optional) - Показать только закрепленные новости

**Ответ:**
```json
{
    "success": true,
    "data": {
        "news": [
            {
                "id": 1,
                "title": "Заголовок новости",
                "slug": "zagolovok-novosti",
                "content": "Содержание новости...",
                "excerpt": "Краткое описание...",
                "image_url": "https://beta.appp-psy.ru/storage/news/image.jpg",
                "type": "general",
                "type_label": "Новость",
                "priority": "normal",
                "priority_label": "Обычный",
                "priority_color": "blue",
                "is_featured": false,
                "is_pinned": false,
                "published_at": "2025-09-10T10:00:00.000000Z",
                "formatted_published_at": "10.09.2025 10:00",
                "author": {
                    "id": 1,
                    "firstname": "Иван",
                    "lastname": "Иванов",
                    "avatar": "https://beta.appp-psy.ru/storage/avatars/avatar.jpg"
                },
                "likes_count": 15,
                "dislikes_count": 2,
                "is_liked": false,
                "is_disliked": false,
                "views_count": 150,
                "created_at": "2025-09-10T10:00:00.000000Z",
                "updated_at": "2025-09-10T10:00:00.000000Z"
            }
        ],
        "pagination": {
            "current_page": 1,
            "last_page": 5,
            "per_page": 15,
            "total": 75,
            "from": 1,
            "to": 15
        }
    }
}
```

#### GET /api/news/{slug}
Получить конкретную новость.

**Ответ:** Аналогичен элементу из списка новостей.

#### POST /api/news
Создать новость. Требует аутентификации и прав на создание новостей.

**Заголовки:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Тело запроса:**
```json
{
    "title": "Заголовок новости",
    "content": "Содержание новости...",
    "excerpt": "Краткое описание...",
    "type": "general",
    "priority": "normal",
    "is_featured": false,
    "is_pinned": false,
    "published_at": "2025-09-10T10:00:00.000000Z"
}
```

#### PUT /api/news/{slug}
Обновить новость. Требует аутентификации и прав на редактирование.

#### DELETE /api/news/{slug}
Удалить новость. Требует аутентификации и прав на удаление.

#### POST /api/news/{slug}/like
Поставить лайк новости. Требует аутентификации.

#### POST /api/news/{slug}/dislike
Поставить дизлайк новости. Требует аутентификации.

#### GET /api/news/{slug}/like-status
Получить статус лайков новости.

### Блог

#### GET /api/blog
Получить список статей блога.

**Параметры запроса:**
- `page` (int, optional) - Номер страницы (по умолчанию: 1)
- `per_page` (int, optional) - Количество записей на странице (по умолчанию: 15, максимум: 100)
- `category_id` (int, optional) - Фильтр по категории
- `author_id` (int, optional) - Фильтр по автору
- `search` (string, optional) - Поиск по заголовку и содержанию

**Ответ:**
```json
{
    "success": true,
    "data": {
        "blogs": [
            {
                "id": 1,
                "title": "Заголовок статьи",
                "slug": "zagolovok-stati",
                "content": "Содержание статьи...",
                "excerpt": "Краткое описание...",
                "thumbnail": "https://beta.appp-psy.ru/storage/blog/thumbnail.jpg",
                "status": "published",
                "status_label": "Опубликовано",
                "category": {
                    "id": 1,
                    "name": "Психология",
                    "slug": "psihologiya"
                },
                "author": {
                    "id": 1,
                    "firstname": "Иван",
                    "lastname": "Иванов",
                    "avatar": "https://beta.appp-psy.ru/storage/avatars/avatar.jpg"
                },
                "published_at": "2025-09-10T10:00:00.000000Z",
                "meta_title": "SEO заголовок",
                "meta_description": "SEO описание",
                "views_count": 250,
                "likes_count": 20,
                "dislikes_count": 1,
                "is_liked": false,
                "is_disliked": false,
                "comments_count": 5,
                "created_at": "2025-09-10T10:00:00.000000Z",
                "updated_at": "2025-09-10T10:00:00.000000Z"
            }
        ],
        "pagination": {
            "current_page": 1,
            "last_page": 3,
            "per_page": 15,
            "total": 45,
            "from": 1,
            "to": 15
        }
    }
}
```

#### GET /api/blog/{slug}
Получить конкретную статью блога.

#### GET /api/blog/{slug}/comments
Получить комментарии к статье.

#### POST /api/blog
Создать статью блога. Требует аутентификации.

**Тело запроса:**
```json
{
    "title": "Заголовок статьи",
    "content": "Содержание статьи...",
    "excerpt": "Краткое описание...",
    "category_id": 1,
    "status": "published",
    "meta_title": "SEO заголовок",
    "meta_description": "SEO описание"
}
```

#### PUT /api/blog/{slug}
Обновить статью блога. Требует аутентификации и прав на редактирование.

#### DELETE /api/blog/{slug}
Удалить статью блога. Требует аутентификации и прав на удаление.

#### POST /api/blog/{slug}/like
Поставить лайк статье. Требует аутентификации.

#### POST /api/blog/{slug}/dislike
Поставить дизлайк статье. Требует аутентификации.

#### POST /api/blog/{slug}/comments
Добавить комментарий к статье. Требует аутентификации.

**Тело запроса:**
```json
{
    "content": "Текст комментария",
    "parent_id": null
}
```

#### POST /api/blog/{slug}/comments/{comment}/like
Поставить лайк комментарию. Требует аутентификации.

### Избранное

#### POST /api/favorites/toggle
Переключить состояние избранного (добавить/убрать). Требует аутентификации.

**Тело запроса:**
```json
{
    "favorable_id": 1,
    "favorable_type": "App\\Models\\Club"
}
```

**Ответ:**
```json
{
    "success": true,
    "message": "Добавлено в избранное",
    "data": {
        "is_favorited": true,
        "message": "Добавлено в избранное"
    }
}
```

#### GET /api/favorites
Получить все избранное пользователя. Требует аутентификации.

**Ответ:**
```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "favorable_id": 5,
            "favorable_type": "App\\Models\\Club",
            "favorable": {
                "id": 5,
                "name": "Клуб психологов",
                "slug": "club-psychologists",
                "type": "Club"
            },
            "created_at": "2025-09-10T10:00:00.000000Z",
            "updated_at": "2025-09-10T10:00:00.000000Z"
        }
    ]
}
```

#### GET /api/favorites/by-type
Получить избранное пользователя по типу. Требует аутентификации.

**Параметры запроса:**
- `type` (string, required) - Тип объекта (App\Models\Meeting, App\Models\Club, App\Models\Course)

#### GET /api/favorites/check
Проверить, добавлен ли объект в избранное. Требует аутентификации.

**Параметры запроса:**
- `favorable_id` (int, required) - ID объекта
- `favorable_type` (string, required) - Тип объекта

#### GET /api/favorites/stats
Получить статистику избранного пользователя. Требует аутентификации.

### Комментарии

#### GET /api/meetings/{meeting}/comments
Получить комментарии к встрече.

**Параметры запроса:**
- `page` (int, optional) - Номер страницы (по умолчанию: 1)
- `per_page` (int, optional) - Количество записей на странице (по умолчанию: 15, максимум: 100)

**Ответ:**
```json
{
    "success": true,
    "data": {
        "comments": [
            {
                "id": 1,
                "content": "Текст комментария",
                "status": "approved",
                "user": {
                    "id": 1,
                    "firstname": "Иван",
                    "lastname": "Иванов",
                    "avatar": "https://beta.appp-psy.ru/storage/avatars/avatar.jpg"
                },
                "parent_id": null,
                "likes_count": 5,
                "is_liked": false,
                "replies": [],
                "created_at": "2025-09-10T10:00:00.000000Z",
                "updated_at": "2025-09-10T10:00:00.000000Z"
            }
        ],
        "pagination": {
            "current_page": 1,
            "last_page": 3,
            "per_page": 15,
            "total": 45,
            "from": 1,
            "to": 15
        }
    }
}
```

#### POST /api/meetings/{meeting}/comments
Добавить комментарий к встрече. Требует аутентификации.

**Тело запроса:**
```json
{
    "content": "Текст комментария"
}
```

#### POST /api/meetings/{meeting}/comments/{comment}/replies
Добавить ответ на комментарий. Требует аутентификации.

**Тело запроса:**
```json
{
    "content": "Текст ответа"
}
```

#### POST /api/comments/{comment}/like
Поставить лайк комментарию. Требует аутентификации.

#### GET /api/comments/{comment}/like-status
Получить статус лайков комментария.

### Лайки

#### POST /api/likes/toggle
Переключить лайк/дизлайк для любого объекта. Требует аутентификации.

**Тело запроса:**
```json
{
    "likeable_id": 1,
    "likeable_type": "App\\Models\\News",
    "type": "like"
}
```

**Ответ:**
```json
{
    "success": true,
    "message": "Лайк поставлен",
    "data": {
        "is_liked": true,
        "is_disliked": false,
        "likes_count": 15,
        "dislikes_count": 2
    }
}
```

#### GET /api/likes/status
Получить статус лайков для объекта.

**Параметры запроса:**
- `likeable_id` (int, required) - ID объекта
- `likeable_type` (string, required) - Тип объекта

### Роли

#### GET /api/roles
Получить список всех ролей.

**Ответ:**
```json
[
    {
        "name": "Пользователь",
        "color": "#6B7280"
    },
    {
        "name": "Администратор",
        "color": "#dc2626"
    }
]
```

## Лимиты

- Загрузка аватара: максимум 2MB
- Поддерживаемые форматы аватара: JPEG, PNG, JPG, GIF
- Загрузка изображений новостей/блога: максимум 2MB
- Пагинация: по умолчанию 15 записей на страницу, максимум 100
- Длина комментариев: максимум 2000 символов
