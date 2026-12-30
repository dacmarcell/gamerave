package com.dacti.gatekeeperpattern;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest(properties = "jwt.secret=segredo-usado-somente-nos-testes-123")
class GatekeeperpatternApplicationTests {

	@Test
	void contextLoads() {
	}

}
