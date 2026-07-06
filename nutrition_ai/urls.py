"""
URL configuration for nutrition_ai project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/4.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include
from django.shortcuts import render
import os
import markdown

def home(request):
    return render(request, 'home.html')

def docs_view(request):
    from django.conf import settings
    base_dir = settings.BASE_DIR
    md_files = [
        'IMPLEMENTATION_SUMMARY.md',
        'ML_ARCHITECTURE_REFERENCE.md',
        'ML_IMPLEMENTATION_GUIDE.md',
        'WEIGHT_AND_HABIT_TRACKING.md',
        'HEALTH_CONDITIONS_IMPLEMENTATION.md',
        'README_ML_SETUP.md',
        'DELIVERY_SUMMARY.md',
        'USER_FEEDBACK_IMPLEMENTATION.md'
    ]
    
    docs_html = ""
    for f in md_files:
        path_file = os.path.join(base_dir, f)
        if os.path.exists(path_file):
            with open(path_file, 'r', encoding='utf-8') as file:
                text = file.read()
                html = markdown.markdown(text, extensions=['fenced_code', 'tables'])
                docs_html += f"<div class='doc-section'>{html}</div><hr style='border:1px solid var(--accent); margin: 30px 0;'>"
                
    return render(request, 'docs.html', {'docs_html': docs_html})

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', home, name='home'),
    path('docs/', docs_view, name='docs'),
    path('accounts/', include('accounts.urls')),
    path('dashboard/', include('dashboard.urls')),
    path('recommendations/', include('recommendations.urls')),
    path('avatar/', include('avatar.urls')),
]