import uuid
from rest_framework import serializers
from .models import User

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password', 'subdomain']
        extra_kwargs = {
            'password': {'write_only': True},
            'subdomain': {'required': False}
        }

    def create(self, validated_data):
        if 'subdomain' not in validated_data:
            validated_data['subdomain'] = str(uuid.uuid4())
        user = User.objects.create_user(**validated_data)
        return user
