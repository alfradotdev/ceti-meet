class Styles
{
	constructor()
	{
		this.topV = 60;
		this.topVLg = 64;
		this.paddingV = 2;
		this.paddingH = 50;
		this.fillRate = 0.95;

		this.topLayerContainer = {
			flex               : '0 0 auto',
			position           : 'absolute',
			borderRadius       : 2,
			backgroundPosition : 'bottom',
			backgroundSize     : 'auto 85%',
			backgroundRepeat   : 'no-repeat',
			height             : '100%',
			width              : '100%',
			zIndex             : 11,

			/* opacity            : 0,*/
			transition : 'opacity 0.1s ease-in-out',
			'&.hover'  :
				{
					backgroundColor : '#051829',
					opacity         : 0.7
				}
		};

		this.smallContainer = {
			position        : 'relative',
			color           : 'rgba(213, 213, 213, 1)',
			border          : '1.5px solid rgba(213, 213, 213, 0.7)',
			backgroundColor : 'rgba(213, 213, 213, 0)',
			margin          : '0.5vmin',
			padding         : '0.5vmin',
			boxShadow       : '0px 3px 5px -1px rgba(0, 0, 0, 0.2), 0px 6px 10px 0px rgba(0, 0, 0, 0.14), 0px 1px 18px 0px rgba(0, 0, 0, 0.12)',
			pointerEvents   : 'auto',
			transition      : 'background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
			'&:hover'       :
				{
					backgroundColor : 'rgba(213, 213, 213, 0.4)'
				}
		};
		this.viewContainer =
		{
			position : 'relative',
			width    : '100%',
			height   : '100%'
		};
		this.titleShareScreen =
		{
			backgroundColor : 'rgb(17,34,53)',
			position        : 'absolute',
			float           : 'left',
			top             : '0%',
			left            : '0%',
			paddingLeft  			: '5px',
			paddingRight 			: '5px',
			color           : 'rgb(214,207,207)',
			fontSize        : '1em',
			margin          : 0,
			opacity         : 0.9,
			transition      : 'opacity 0.1s ease-in-out',
			'&.hover'       :
			{
				opacity : 1
			},
			'&.smallContainer' :
			{
				fontSize : '0.8em'
			},
			zIndex	: 300
		};
	}

	color(color, opacity=1)
	{
		const colors = {
			yellow : `rgb(246,214,105,${opacity})`
		};

		return colors[color];
	}

	primaryColor(opacity=1)
	{
		return `rgb(17,68,179, ${opacity})`;
	}

	secondaryColor(opacity=1)
	{
		return `rgb(217,48,38, ${opacity})`;
	}

	defaultColor(opacity=1)
	{
		return `rgb(213, 213, 213, ${opacity})`;
	}

	controlsCSS(options={
		theme     : null,
		align     : 'flex-start',
		direction : 'row',
		opacity   : 1,
		justify   : 'flex-end'
	})
	{
		return {
			position       : 'absolute',
			width          : '100%',
			height         : '100%',
			display        : 'flex',
			flexDirection  : options.direction,
			justifyContent : options.justify,
			alignItems     : options.align,
			padding        : options.theme.spacing(0.5),
			zIndex         : 31,
			touchAction    : 'none',
			pointerEvents  : 'none',
			transition     : 'opacity 0.3s',
			opacity       	: options.opacity,
			'&.hide'       :
				{
					transition : 'opacity 0.1s ease-in-out',
					opacity    : 0
				},
			'&.hover' :
				{
					opacity : 1
				}
		};
	}

	participantNameContainerStyle()
	{
		return {
			flex               : '0 0 auto',
			position          	: 'absolute',
			borderRadius      	: 2,
			backgroundPosition : 'bottom',
			backgroundSize     : 'auto 85%',
			backgroundRepeat   : 'no-repeat',
			height           		: '100%',
			width            		: '100%',
			zIndex             : 7,
			opacity            : 0,
			transition         : 'opacity 0.1s ease-in-out',
			'&.hover'          :
				{
					backgroundColor : '#051829',
					opacity         : 0.7
				}
		};
	}

	participantNameStyle(isMe=true)
	{
		return {
			position   : 'absolute',
			float      : 'left',
			top        : '50%',
			left       : '50%',
			transform  : 'translate(-50%, -50%)',
			color      : 'rgba(255, 255, 255, 0.5)',
			margin     : 0,
			opacity    : 0,
			transition : 'opacity 0.1s ease-in-out',
			'&.isMe'   : {
				fontSize : '6em'
			},
			'&.isPeer' : {
				fontSize : '2em'
			},
			'&.isMeSmallContainer' : {
				fontSize : '2em'
			},
			'&.isPeerSmallContainer' : {
				fontSize : '1em'
			},
			'&.hover' :
				{
					opacity : 1
				}
		};
	}

	isMinContainer(size)
	{
		return size < 150;
	}

	isSmall(size)
	{
		return this.size(size) === 'small';
	}

	size(size)
	{
		return size < 370 ? 'small' : (size < 500 ? 'medium' : 'large');
	}
}