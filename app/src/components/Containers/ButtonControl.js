import React from 'react';
import { withStyles } from '@material-ui/core/styles';
import IconButton from '@material-ui/core/IconButton';
import PropTypes from 'prop-types';
import Fab from '@material-ui/core/Fab';
import classnames from 'classnames';

const hover = {
	color           : 'rgb(255,255,255) !important',
	backgroundColor : 'rgba(213,213,213,0.3)'
};

const buttonsVariants = {
	backgroundColor : 'rgba(213, 213, 213, 0)',
	border          : '1.5px solid rgba(213, 213, 213, 0.7)',
	color           : 'rgba(243,238,238,0.9)',
	boxShadow       : '0px 3px 5px -1px rgba(0, 0, 0, 0.2), 0px 6px 10px 0px rgba(0, 0, 0, 0.14), 0px 1px 18px 0px rgba(0, 0, 0, 0.12)',
	pointerEvents   : 'auto',
	transition      : 'background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
	'&:hover'       : hover,
	'&.disabled'    : {
		color           : 'rgba(213, 213, 213, 0.3)',
		border          : '1.5px solid rgba(213, 213, 213, 0.3)',
		backgroundColor : 'rgba(213, 213, 213, 0.1)'
	},
	'&.defaultColor' : {
		backgroundColor : window.style.defaultColor(0),
		border          : `1.5px solid ${window.style.defaultColor(0.7)}`,
		'&:hover'       : hover
	},
	'&.primaryColor' : {
		backgroundColor : window.style.primaryColor(),
		border          : `1.5px solid ${window.style.primaryColor()}`,
		'&:hover'       : {
			backgroundColor : window.style.primaryColor(0.7)
		}
	},
	'&.secondaryColor' : {
		backgroundColor : window.style.secondaryColor(),
		border          : `1.5px solid ${window.style.secondaryColor()}`,
		'&:hover'       : {
			backgroundColor : window.style.secondaryColor(0.7)
		}
	},
	'&.yellowColor' : {
		backgroundColor : window.style.color('yellow'),
		border          : `1.5px solid ${window.style.color('yellow')}`,
		color          	: window.style.secondaryColor(),
		'&:hover'       : {
			backgroundColor : window.style.color('yellow', 0.7)
		}
	}
};

const styles = (theme) =>
	({
		smallContainer : { ...{
			margin   : '0.5vmin',
			padding  : '0.5vmin',
			position : 'relative'
		},
		...buttonsVariants
		},
		fab : {
			...{
				margin : theme.spacing(1)
			},
			...buttonsVariants
		}
	});

const ButtonInput = (props) =>
{
	const {
		areaLabel,
		boxSize,
		disabled,
		onClick,
		color,
		classes,
		content,
		type,
		className
	} = props;

	const hasColor = typeof color != 'undefined';
	const meType = typeof type == 'undefined' ? 'button' : 'fab';
	const size = window.style.size(boxSize ? boxSize : document.body.clientWidth);
	const meClasses = typeof className == 'undefined' ? (size === 'small' ? classes.smallContainer : classes.fab) : classes.fab;
	const _classname = classnames(meClasses, disabled ? 'disabled' : null, (hasColor && !disabled) ? `${color}Color` : null);

	return (
		<React.Fragment>
			{(meType === 'button') ?
				<IconButton
					aria-label={areaLabel}
					className={_classname}
					disabled={disabled}
					size={size}
					onClick={(event) =>
					{
						event.stopPropagation();
						setTimeout(onClick, 0);
					}}
				>
					{content}
				</IconButton>
				:
				<Fab
					aria-label={areaLabel}
					className={_classname}
					disabled={disabled}
					size={size}
					onClick={(event) =>
					{
						event.stopPropagation();
						setTimeout(onClick, 0);
					}}
				>
					{content}
				</Fab>
			}
		</React.Fragment>
	);
};

ButtonInput.propTypes =
	{
		areaLabel : PropTypes.object.isRequired,
		boxSize   : PropTypes.bool.isRequired,
		disabled  : PropTypes.bool.isRequired,
		onClick   : PropTypes.object.isRequired,
		color     : PropTypes.object.isRequired,
		classes   : PropTypes.object.isRequired,
		content   : PropTypes.object.isRequired,
		theme     : PropTypes.object.isRequired,
		className : PropTypes.object.isRequired,
		type   			: PropTypes.string.isRequired
	};
export default withStyles(styles, { withTheme: true })(ButtonInput);
