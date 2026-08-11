package com.findlove.config;

import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Component;

@Component
public class StartupReadyListener {

	private final Environment environment;

	public StartupReadyListener(Environment environment) {
		this.environment = environment;
	}

	@EventListener(ApplicationReadyEvent.class)
	public void onReady() {
		String port = environment.getProperty("server.port", "8090");
		System.out.println();
		System.out.println("============================================================");
		System.out.println(" FindLove 백엔드 실행 완료!");
		System.out.println(" API 주소 : http://localhost:" + port);
		System.out.println(" 데모 로그인 : jun / demo1234");
		System.out.println(" 관리자 로그인 : admin / admin");
		System.out.println(" 이제 Expo(모바일)를 실행해도 됩니다.");
		System.out.println("============================================================");
		System.out.println();
	}
}
