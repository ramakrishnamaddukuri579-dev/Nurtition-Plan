# User Feedback Widget Implementation Guide

## Overview
A new user feedback feature has been implemented to allow users to intuitively record their thoughts and send feedback directly through the web application. Much like the existing "Avatar Assistant" chat widget, the feedback mechanism uses a discreet floating widget in the lower corner of the screen.

Admins can review the collected feedback seamlessly through the built-in Django Admin Interface.

---

## 1. Database Model (`avatar/models.py`)

A new `UserFeedback` model was added to capture feedback accurately.

```python
from django.db import models
from django.contrib.auth.models import User

class UserFeedback(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Feedback from {self.user.username if self.user else 'Anonymous'} - {self.created_at.strftime('%Y-%m-%d %H:%M')}"
```

**Fields**:
- `user`: References the currently authenticated `User`, stored so you know who provided the feedback. Can be `None` if the feedback is anonymous.
- `message`: Captures the core feedback typed by the user as arbitrary length text.
- `created_at`: The exact timestamp automatically recorded at submission. 

---

## 2. API Endpoint (`avatar/views.py` & `avatar/urls.py`)

A specialized asynchronous API connection powers the floating widget, making sure the user never has to reload the page to submit their request.

**`submit_feedback` View (`avatar/views.py`)**:
- Uses the `@csrf_exempt` decorator (ideal for simple stateless JSON posts alongside the existing chat tools).
- Extracts and cleans the incoming string from `message`. Returns status a `HTTP 400` validation error if the message comes out empty.
- Automatically connects the existing `request.user` details over to the model.
- Serializes and replies with simple JSON responses (e.g. `{"success": True}`) depending on the outcome.

**Routing (`avatar/urls.py`)**:
- Endpoint configured securely at `/avatar/feedback/`.

---

## 3. The Frontend Interface (`templates/base.html`)

By nesting the feedback tool directly in the `base.html` template, the floating widget becomes globally accessible on all site pages.

### Design
- **Icon Visibility**: The `#feedback-character-container` uses a 💬 icon floating quietly on the left side to contrast harmoniously with the existing Avatar Assistant.
- **Chat Box Simulation**: Activating the icon reveals `#feedback-chat-box`, an elegant glassmorphism and fully theme-variable compliant chat interface.
- **Asynchronous Execution**: Vanilla JavaScript captures the user's interactions using `document.getElementById()`, posts the input gracefully via the vanilla `fetch()` API, issues a visible thank you message, and automatically closes the dialogue un-intrusively after an elapsed time.

---

## 4. Admin Portal Integration (`avatar/admin.py`)

A custom `ModelAdmin` explicitly formats the display of raw data for managers using the Django Admin UI.

```python
from django.contrib import admin
from .models import UserFeedback

@admin.register(UserFeedback)
class UserFeedbackAdmin(admin.ModelAdmin):
    list_display = ('user', 'message', 'created_at')
    list_filter = ('created_at',)
    search_fields = ('message', 'user__username')
```

**Admin Upgrades**:
- **Structured Rendering**: Uses `list_display` to surface critical details right off the bat (User, Message preview, Timestamp).
- **Filtering Capabilities**: Enables filtering queries by date explicitly through `list_filter`.
- **Global Searching**: Admins can use the built-in search bar targeting the inner text of the messages alongside the explicit `username` mapping to filter requests on the fly. 

---

## Summary
The system provides a lightweight, non-blocking, and seamlessly styled feedback engine that encourages interaction and streamlines developer moderation seamlessly behind the scenes.
