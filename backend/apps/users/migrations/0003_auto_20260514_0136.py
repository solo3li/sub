import uuid
from django.db import migrations

def generate_uuid_subdomains(apps, schema_editor):
    User = apps.get_model('users', 'User')
    for user in User.objects.all():
        user.subdomain = str(uuid.uuid4())
        user.save()

class Migration(migrations.Migration):

    dependencies = [
        ('users', '0002_alter_user_subdomain'),
    ]

    operations = [
        migrations.RunPython(generate_uuid_subdomains),
    ]
