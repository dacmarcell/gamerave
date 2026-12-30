package com.dacti.gatekeeperpattern.filters;

import java.util.Set;

final class AccessRules {
    private static final Set<String> READ_METHODS = Set.of("GET", "HEAD", "OPTIONS");
    private static final Set<String> PUBLIC_WRITES = Set.of("/api/auth/login", "/api/auth/register");

    private AccessRules() {
    }

    static boolean needsToken(String method, String path) {
        if (path.startsWith("/api/games")) {
            return true;
        }

        // O front monta URLs como /api//auth/login
        String normalized = path.replaceAll("/+", "/");

        return normalized.startsWith("/api/")
            && !READ_METHODS.contains(method)
            && !PUBLIC_WRITES.contains(normalized);
    }
}
