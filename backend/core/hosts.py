from django_hosts import patterns, host

host_patterns = patterns(
    '',
    host(r'www', 'core.urls', name='www'),
    host(r'(?P<subdomain>[a-f0-9-]+)', 'core.urls', name='tenant'),
)
