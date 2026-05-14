from django.http import HttpResponseForbidden

class TenantMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        host = request.get_host()
        parts = host.split('.')
        
        # Check if it's a subdomain (excluding 'www' and base domain)
        if len(parts) > 2 and parts[0] != 'www':
            subdomain = parts[0]
            
            # If user is authenticated, they MUST match the subdomain
            if request.user.is_authenticated:
                if request.user.subdomain != subdomain:
                    return HttpResponseForbidden("You do not have access to this workspace.")
        
        return self.get_response(request)
