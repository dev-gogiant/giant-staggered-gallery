<?php
/**
 * Plugin Name:       Staggered Gallery Slider
 * Description:       A cinematic staggered image gallery with scroll reveal animations and slider functionality. Features responsive grid layouts, smooth transitions, and interactive controls.
 * Version:           0.1.0
 * Requires at least: 6.1
 * Requires PHP:      7.4
 * Author:            WordPress Telex
 * License:           GPLv2 or later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       telex-staggered-gallery
 *
 * @package TelexStaggeredGallery
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Registers the block using the metadata loaded from the `block.json` file.
 * Behind the scenes, it registers also all assets so they can be enqueued
 * through the block editor in the corresponding context.
 *
 * @see https://developer.wordpress.org/reference/functions/register_block_type/
 */
function telex_staggered_gallery_block_init() {
	register_block_type( __DIR__ . '/build/' );
}
add_action( 'init', 'telex_staggered_gallery_block_init' );