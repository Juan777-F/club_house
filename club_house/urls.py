from django.contrib import admin
from django.urls import path, include
from django.conf import settings             # Importante
from django.conf.urls.static import static   # Importante

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('core.urls')),
]

# Esta parte es la "magia" que hace que funcionen los estilos en tu PC
if settings.DEBUG:
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT) # Si usas imágenes luego