from .base import *

DEBUG = True
CORS_ALLOW_ALL_ORIGINS = True

ALLOWED_HOSTS = ['127.0.0.1', 'localhost']

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'gradeportal',
        'USER': 'admin',
        'PASSWORD': 'Vivek@123',
        'HOST': 'localhost',
        'PORT': '5432',
    }
}


