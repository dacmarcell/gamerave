package com.dacti.gatekeeperpattern.utils;

import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class JwtUtil {
    private static final int MIN_SECRET_BYTES = 32;
    private static final String OLD_DEFAULT = "default_secret_key_change_in_production";

    private final String secret;

    public JwtUtil(@Value("${jwt.secret}") String secret){
        if(secret.getBytes().length < MIN_SECRET_BYTES || secret.equals(OLD_DEFAULT)){
            throw new IllegalStateException("JWT_SECRET ausente, curto demais (minimo de 32 bytes) ou igual ao valor de exemplo antigo");
        }
        this.secret = secret;
    }

    public boolean isValid(String token){
        try{
            Jwts.parserBuilder()
                .setSigningKey(Keys.hmacShaKeyFor(secret.getBytes()))
                .build()
                .parseClaimsJws(token);

            return true;
        }catch(JwtException e){
            return false;
        }
    }
}
