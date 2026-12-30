package com.dacti.gatekeeperpattern.filters;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

class AccessRulesTests {
    @Test
    void escritaExigeToken() {
        assertTrue(AccessRules.needsToken("POST", "/api/reviews"));
        assertTrue(AccessRules.needsToken("PUT", "/api//reviews/1"));
        assertTrue(AccessRules.needsToken("DELETE", "/api/reviews/1"));
        assertTrue(AccessRules.needsToken("POST", "/api//like/1"));
        assertTrue(AccessRules.needsToken("POST", "/api/like-review/1"));
        assertTrue(AccessRules.needsToken("DELETE", "/api//games/1"));
        assertTrue(AccessRules.needsToken("GET", "/api/games"));
    }

    @Test
    void loginCadastroELeituraFicamAbertos() {
        assertFalse(AccessRules.needsToken("POST", "/api//auth/login"));
        assertFalse(AccessRules.needsToken("POST", "/api/auth/register"));
        assertFalse(AccessRules.needsToken("GET", "/api/reviews"));
        assertFalse(AccessRules.needsToken("GET", "/api//games"));
        assertFalse(AccessRules.needsToken("POST", "/login"));
    }
}
