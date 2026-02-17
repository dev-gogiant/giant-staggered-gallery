<?php
/**
 * Render callback for the Staggered Gallery block
 *
 * @param array    $attributes Block attributes.
 * @param string   $content    Block content.
 * @param WP_Block $block      Block instance.
 * @return string Rendered block HTML.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$images = isset( $attributes['images'] ) ? $attributes['images'] : array();
$auto_scroll_duration = isset( $attributes['autoScrollDuration'] ) ? $attributes['autoScrollDuration'] : 5000;
$aspect_ratio = isset( $attributes['aspectRatio'] ) ? $attributes['aspectRatio'] : '1-1';
$image_gap = isset( $attributes['imageGap'] ) ? $attributes['imageGap'] : 0;
$enable_stagger = isset( $attributes['enableStagger'] ) ? $attributes['enableStagger'] : true;
$items_per_slide_desktop = isset( $attributes['itemsPerSlideDesktop'] ) ? $attributes['itemsPerSlideDesktop'] : 4;
$items_per_slide_tablet = isset( $attributes['itemsPerSlideTablet'] ) ? $attributes['itemsPerSlideTablet'] : 3;
$items_per_slide_mobile = isset( $attributes['itemsPerSlideMobile'] ) ? $attributes['itemsPerSlideMobile'] : 2;
$show_controls = isset( $attributes['showControls'] ) ? $attributes['showControls'] : false;
$controls_style = isset( $attributes['controlsStyle'] ) ? $attributes['controlsStyle'] : 'arrows';
$controls_color = isset( $attributes['controlsColor'] ) ? $attributes['controlsColor'] : '#000000';
$controls_background = isset( $attributes['controlsBackground'] ) ? $attributes['controlsBackground'] : '#ffffff';
$controls_size = isset( $attributes['controlsSize'] ) ? $attributes['controlsSize'] : 48;
$scroll_style = isset( $attributes['scrollStyle'] ) ? $attributes['scrollStyle'] : 'continuous';

if ( empty( $images ) ) {
	return '<div ' . get_block_wrapper_attributes() . '><p>' . esc_html__( 'No images in gallery. Please add images in the editor.', 'telex-staggered-gallery' ) . '</p></div>';
}

$wrapper_attributes = get_block_wrapper_attributes(
	array(
		'data-auto-scroll-duration' => $auto_scroll_duration,
		'data-aspect-ratio' => $aspect_ratio,
		'data-image-gap' => $image_gap,
		'data-enable-stagger' => $enable_stagger ? 'true' : 'false',
		'data-items-per-slide-desktop' => $items_per_slide_desktop,
		'data-items-per-slide-tablet' => $items_per_slide_tablet,
		'data-items-per-slide-mobile' => $items_per_slide_mobile,
		'data-show-controls' => $show_controls ? 'true' : 'false',
		'data-controls-style' => $controls_style,
		'data-controls-color' => $controls_color,
		'data-controls-background' => $controls_background,
		'data-controls-size' => $controls_size,
		'data-scroll-style' => $scroll_style,
		'class' => 'aspect-ratio-' . $aspect_ratio . ( $enable_stagger ? ' enable-stagger' : '' ),
		'style' => '--gallery-gap: ' . esc_attr( $image_gap ) . 'rem; --items-per-slide: ' . esc_attr( $items_per_slide_desktop + 1 ) . ';',
	)
);

?>
<div <?php echo $wrapper_attributes; ?>>
	<div class="staggered-gallery-container">
		<div class="staggered-gallery-track">
			<?php foreach ( $images as $index => $image ) : ?>
				<div class="gallery-item" data-stagger-index="<?php echo esc_attr( $index ); ?>">
					<div class="image-wrapper">
						<img 
							src="<?php echo esc_url( $image['url'] ); ?>" 
							alt="<?php echo esc_attr( isset( $image['alt'] ) ? $image['alt'] : '' ); ?>"
							loading="lazy"
						/>
					</div>
				</div>
			<?php endforeach; ?>
		</div>
	</div>
</div>