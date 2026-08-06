package com.findlove;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.security.autoconfigure.UserDetailsServiceAutoConfiguration;

@SpringBootApplication(exclude = UserDetailsServiceAutoConfiguration.class)
public class FindLoveApplication {

	public static void main(String[] args) {
		SpringApplication.run(FindLoveApplication.class, args);
	}

}
