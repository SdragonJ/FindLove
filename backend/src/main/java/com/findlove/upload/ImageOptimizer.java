package com.findlove.upload;

import java.awt.Graphics2D;
import java.awt.RenderingHints;
import java.awt.image.BufferedImage;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Path;
import javax.imageio.IIOImage;
import javax.imageio.ImageIO;
import javax.imageio.ImageWriteParam;
import javax.imageio.ImageWriter;
import javax.imageio.stream.ImageOutputStream;

/**
 * 업로드 사진을 표시용 크기로 줄여 저장 (큰 원본 JPEG 점진 로딩 완화).
 */
public final class ImageOptimizer {

	private static final int MAX_EDGE = 720;
	private static final float JPEG_QUALITY = 0.82f;

	private ImageOptimizer() {
	}

	public static void saveOptimized(InputStream in, Path targetJpg) throws IOException {
		BufferedImage src = ImageIO.read(in);
		if (src == null) {
			throw new IOException("이미지를 읽을 수 없습니다.");
		}

		int w = src.getWidth();
		int h = src.getHeight();
		int max = Math.max(w, h);
		BufferedImage out = src;
		if (max > MAX_EDGE) {
			double scale = (double) MAX_EDGE / max;
			int nw = Math.max(1, (int) Math.round(w * scale));
			int nh = Math.max(1, (int) Math.round(h * scale));
			out = new BufferedImage(nw, nh, BufferedImage.TYPE_INT_RGB);
			Graphics2D g = out.createGraphics();
			g.setRenderingHint(RenderingHints.KEY_INTERPOLATION, RenderingHints.VALUE_INTERPOLATION_BILINEAR);
			g.setRenderingHint(RenderingHints.KEY_RENDERING, RenderingHints.VALUE_RENDER_QUALITY);
			g.drawImage(src, 0, 0, nw, nh, null);
			g.dispose();
		} else if (src.getType() != BufferedImage.TYPE_INT_RGB) {
			out = new BufferedImage(w, h, BufferedImage.TYPE_INT_RGB);
			Graphics2D g = out.createGraphics();
			g.drawImage(src, 0, 0, null);
			g.dispose();
		}

		ImageWriter writer = ImageIO.getImageWritersByFormatName("jpg").next();
		ImageWriteParam param = writer.getDefaultWriteParam();
		if (param.canWriteCompressed()) {
			param.setCompressionMode(ImageWriteParam.MODE_EXPLICIT);
			param.setCompressionQuality(JPEG_QUALITY);
		}
		try (ImageOutputStream ios = ImageIO.createImageOutputStream(targetJpg.toFile())) {
			writer.setOutput(ios);
			writer.write(null, new IIOImage(out, null, null), param);
		} finally {
			writer.dispose();
		}
	}
}
