/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps, MediaPlaceholder, MediaUpload, InspectorControls } from '@wordpress/block-editor';
import { Button, Placeholder, PanelBody, RangeControl, SelectControl, ToggleControl, ColorPicker } from '@wordpress/components';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @param {Object} props - Block properties
 * @return {Element} Element to render.
 */
export default function Edit( { attributes, setAttributes } ) {
	const { 
		images, 
		autoScrollDuration, 
		aspectRatio, 
		imageGap, 
		enableStagger,
		itemsPerSlideDesktop,
		itemsPerSlideTablet,
		itemsPerSlideMobile,
		showControls,
		controlsStyle,
		controlsColor,
		controlsBackground,
		controlsSize,
		scrollStyle
	} = attributes;

	const blockProps = useBlockProps( {
		className: 'staggered-gallery-slider-editor',
	} );

	const onSelectImages = ( newImages ) => {
		setAttributes( {
			images: newImages.map( ( image ) => ( {
				id: image.id,
				url: image.url,
				alt: image.alt || '',
				caption: image.caption || '',
			} ) ),
		} );
	};

	const removeImage = ( index ) => {
		const newImages = [ ...images ];
		newImages.splice( index, 1 );
		setAttributes( { images: newImages } );
	};

	if ( images.length === 0 ) {
		return (
			<div { ...blockProps }>
				<Placeholder
					icon="images-alt2"
					label={ __( 'Staggered Gallery', 'telex-staggered-gallery' ) }
					instructions={ __( 'Upload images to create a stunning scrolling gallery with customizable animations and controls.', 'telex-staggered-gallery' ) }
				>
					<MediaPlaceholder
						icon="images-alt2"
						labels={ {
							title: __( 'Staggered Gallery', 'telex-staggered-gallery' ),
							instructions: __( 'Upload images or pick from your media library.', 'telex-staggered-gallery' ),
						} }
						onSelect={ onSelectImages }
						accept="image/*"
						allowedTypes={ [ 'image' ] }
						multiple
					/>
				</Placeholder>
			</div>
		);
	}

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Layout Settings', 'telex-staggered-gallery' ) } initialOpen={ true }>
					<RangeControl
						label={ __( 'Images Per Slide (Desktop)', 'telex-staggered-gallery' ) }
						value={ itemsPerSlideDesktop }
						onChange={ ( value ) => setAttributes( { itemsPerSlideDesktop: value } ) }
						min={ 2 }
						max={ 8 }
						step={ 1 }
					/>

					<RangeControl
						label={ __( 'Images Per Slide (Tablet)', 'telex-staggered-gallery' ) }
						value={ itemsPerSlideTablet }
						onChange={ ( value ) => setAttributes( { itemsPerSlideTablet: value } ) }
						min={ 2 }
						max={ 6 }
						step={ 1 }
					/>

					<RangeControl
						label={ __( 'Images Per Slide (Mobile)', 'telex-staggered-gallery' ) }
						value={ itemsPerSlideMobile }
						onChange={ ( value ) => setAttributes( { itemsPerSlideMobile: value } ) }
						min={ 1 }
						max={ 4 }
						step={ 1 }
					/>

					<ToggleControl
						label={ __( 'Enable Vertical Stagger', 'telex-staggered-gallery' ) }
						checked={ enableStagger }
						onChange={ ( value ) => setAttributes( { enableStagger: value } ) }
						help={ __( 'Offset images vertically for a cinematic effect', 'telex-staggered-gallery' ) }
					/>
				</PanelBody>

				<PanelBody title={ __( 'Scroll Settings', 'telex-staggered-gallery' ) }>
					<SelectControl
						label={ __( 'Scroll Style', 'telex-staggered-gallery' ) }
						value={ scrollStyle }
						options={ [
							{ label: __( 'Continuous Smooth', 'telex-staggered-gallery' ), value: 'continuous' },
							{ label: __( 'Slide (Snap to Item)', 'telex-staggered-gallery' ), value: 'slide' },
							{ label: __( 'Fade Transition', 'telex-staggered-gallery' ), value: 'fade' },
						] }
						onChange={ ( value ) => setAttributes( { scrollStyle: value } ) }
						help={ __( 'Choose how the gallery transitions between images', 'telex-staggered-gallery' ) }
					/>

					<RangeControl
						label={ __( 'Animation Speed (seconds)', 'telex-staggered-gallery' ) }
						value={ autoScrollDuration / 1000 }
						onChange={ ( value ) => setAttributes( { autoScrollDuration: value * 1000 } ) }
						min={ 2 }
						max={ 15 }
						step={ 0.5 }
						help={ scrollStyle === 'continuous' 
							? __( 'Time to scroll one image width', 'telex-staggered-gallery' )
							: __( 'Time between transitions', 'telex-staggered-gallery' )
						}
					/>
				</PanelBody>

				<PanelBody title={ __( 'Navigation Controls', 'telex-staggered-gallery' ) }>
					<ToggleControl
						label={ __( 'Show Navigation Controls', 'telex-staggered-gallery' ) }
						checked={ showControls }
						onChange={ ( value ) => setAttributes( { showControls: value } ) }
					/>

					{ showControls && (
						<>
							<SelectControl
								label={ __( 'Control Style', 'telex-staggered-gallery' ) }
								value={ controlsStyle }
								options={ [
									{ label: __( 'Arrows', 'telex-staggered-gallery' ), value: 'arrows' },
									{ label: __( 'Chevrons', 'telex-staggered-gallery' ), value: 'chevrons' },
									{ label: __( 'Circles', 'telex-staggered-gallery' ), value: 'circles' },
									{ label: __( 'Minimal', 'telex-staggered-gallery' ), value: 'minimal' },
								] }
								onChange={ ( value ) => setAttributes( { controlsStyle: value } ) }
							/>

							<RangeControl
								label={ __( 'Control Size (px)', 'telex-staggered-gallery' ) }
								value={ controlsSize }
								onChange={ ( value ) => setAttributes( { controlsSize: value } ) }
								min={ 32 }
								max={ 80 }
								step={ 4 }
							/>

							<div style={{ marginBottom: '16px' }}>
								<label style={{ display: 'block', marginBottom: '8px', fontSize: '11px', fontWeight: 600, textTransform: 'uppercase' }}>
									{ __( 'Icon Color', 'telex-staggered-gallery' ) }
								</label>
								<ColorPicker
									color={ controlsColor }
									onChangeComplete={ ( value ) => setAttributes( { controlsColor: value.hex } ) }
									disableAlpha
								/>
							</div>

							<div style={{ marginBottom: '16px' }}>
								<label style={{ display: 'block', marginBottom: '8px', fontSize: '11px', fontWeight: 600, textTransform: 'uppercase' }}>
									{ __( 'Background Color', 'telex-staggered-gallery' ) }
								</label>
								<ColorPicker
									color={ controlsBackground }
									onChangeComplete={ ( value ) => setAttributes( { controlsBackground: value.hex } ) }
									disableAlpha
								/>
							</div>
						</>
					) }
				</PanelBody>

				<PanelBody title={ __( 'Image Settings', 'telex-staggered-gallery' ) }>
					<SelectControl
						label={ __( 'Aspect Ratio', 'telex-staggered-gallery' ) }
						value={ aspectRatio }
						options={ [
							{ label: __( 'Square (1:1)', 'telex-staggered-gallery' ), value: '1-1' },
							{ label: __( 'Portrait (3:4)', 'telex-staggered-gallery' ), value: '3-4' },
							{ label: __( 'Landscape (4:3)', 'telex-staggered-gallery' ), value: '4-3' },
							{ label: __( 'Wide (16:9)', 'telex-staggered-gallery' ), value: '16-9' },
							{ label: __( 'Tall (2:3)', 'telex-staggered-gallery' ), value: '2-3' },
						] }
						onChange={ ( value ) => setAttributes( { aspectRatio: value } ) }
					/>

					<RangeControl
						label={ __( 'Gap Between Images', 'telex-staggered-gallery' ) }
						value={ imageGap }
						onChange={ ( value ) => setAttributes( { imageGap: value } ) }
						min={ 0 }
						max={ 4 }
						step={ 0.25 }
						help={ __( 'Spacing in rem units (0 = no gap)', 'telex-staggered-gallery' ) }
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				<div className="staggered-gallery-editor-header">
					<div className="editor-info">
						<span className="image-count">
							{ images.length } { __( 'images', 'telex-staggered-gallery' ) }
						</span>
						<span className="layout-info">
							{ itemsPerSlideDesktop }/{ itemsPerSlideTablet }/{ itemsPerSlideMobile } { __( 'per slide', 'telex-staggered-gallery' ) }
						</span>
						<span className="scroll-info">
							{ scrollStyle } ({ autoScrollDuration / 1000 }s)
						</span>
						{ showControls && (
							<span className="controls-info">
								✓ { __( 'Controls', 'telex-staggered-gallery' ) }
							</span>
						) }
					</div>
					<MediaUpload
						onSelect={ onSelectImages }
						allowedTypes={ [ 'image' ] }
						multiple
						value={ images.map( ( img ) => img.id ) }
						render={ ( { open } ) => (
							<Button variant="secondary" onClick={ open }>
								{ __( 'Edit Gallery', 'telex-staggered-gallery' ) }
							</Button>
						) }
					/>
				</div>

				<div className="staggered-gallery-preview">
					<div className="gallery-grid">
						{ images.map( ( image, index ) => (
							<div key={ image.id } className="gallery-item" data-stagger-index={ index }>
								<div className="image-wrapper">
									<img src={ image.url } alt={ image.alt } />
									<button
										className="remove-image"
										onClick={ () => removeImage( index ) }
										aria-label={ __( 'Remove image', 'telex-staggered-gallery' ) }
									>
										×
									</button>
								</div>
							</div>
						) ) }
					</div>
				</div>
			</div>
		</>
	);
}