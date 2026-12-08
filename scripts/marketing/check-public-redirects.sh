#!/usr/bin/env bash
# Read-only public URL checks. Requires curl; run from a network with DNS access.
set -u
for host in nosmo.tech www.nosmo.tech nosmotechnology.co.uk www.nosmotechnology.co.uk; do
  for scheme in http https; do
    for path in / /assets/apparel/crew/ /assets/apparel/crew/crew-packs.html; do
      url="$scheme://$host$path"
      printf '\n=== %s ===\n' "$url"
      # GET, not HEAD: some providers handle HEAD differently. No cookies or authentication.
      # Print all HTTP status and Location headers, and final URL without saving body.
      curl --silent --show-error --location --max-redirs 8 --connect-timeout 5 --max-time 20 \
        --proto '=http,https' --proto-redir '=http,https' \
        --dump-header - --output /dev/null \
        --write-out 'final_status=%{http_code} redirects=%{num_redirects} final_url=%{url_effective}\n' "$url" \
        | awk 'BEGIN{IGNORECASE=1} /^HTTP\// || tolower($0) ~ /^location:/ || /^final_status=/ {print}'
      rc=${PIPESTATUS[0]}
      if [ "$rc" -ne 0 ]; then printf 'curl_error=%s (no verified result)\n' "$rc"; fi
    done
  done
done
