import React from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import { withStyles } from '@material-ui/core/styles';

const styles = () =>
	({
		volumeLarge :
		{
			position       : 'absolute',
			top            : 0,
			bottom         : 0,
			right          : 2,
			display        : 'flex',
			flexDirection  : 'column',
			justifyContent : 'center',
			alignItems     : 'center',
			zIndex       		: 1
		},
		largeBar :
		{
			width        : 6,
			borderRadius : 3
		},
		volumeSmall :
		{
			float          : 'right',
			display        : 'flex',
			flexDirection  : 'row',
			justifyContent : 'flex-start',
			width          : '1vmin',
			position       : 'relative',
			backgroundSize : '75%'
		},
		smallBar :
		{
			flex               : '0 0 auto',
			backgroundSize     : '75%',
			backgroundRepeat   : 'no-repeat',
			backgroundColor    : 'rgba(0, 0, 0, 1)',
			cursor             : 'pointer',
			transitionProperty : 'opacity, background-color',
			width              : 3,
			borderRadius       : 2,
			transitionDuration : '0.25s',
			position           : 'absolute',
			top                : '50%',
			transform          : 'translateY(-50%)',
			'&.level0'         : { height: 0 },
			'&.level1'         : { height: '0.2vh' },
			'&.level2'         : { height: '0.4vh' },
			'&.level3'         : { height: '0.6vh' },
			'&.level4'         : { height: '0.8vh' },
			'&.level5'         : { height: '1.0vh' },
			'&.level6'         : { height: '1.2vh' },
			'&.level7'         : { height: '1.4vh' },
			'&.level8'         : { height: '1.6vh' },
			'&.level9'         : { height: '1.8vh' },
			'&.level10'        : { height: '2.0vh' }
		}
	});

const Volume = (props) =>
{
	const {
		small,
		volume,
		classes
	} = props;

	const style = {
		transitionProperty : 'height background-color',
		transitionDuration : '0.25s',
		height             : `${volume*10}%`,
		backgroundColor    : `rgba(255, ${255 - (volume * 25)}, 0, 0.8)`
	};

	return (
		<div className={small ? classes.volumeSmall : classes.volumeLarge}>
			<div
				style={style}
				className={classnames(
					small ? classes.smallBar : classes.largeBar, `level${volume}`
				)}
			/>
		</div>
	);
};

Volume.propTypes =
{
	small   : PropTypes.bool,
	volume  : PropTypes.number,
	classes : PropTypes.object.isRequired
};

const makeMapStateToProps = (initialState, props) =>
{
	const mapStateToProps = (state) =>
	{
		if (state.peerVolumes[props.id]>state.settings.noiseThreshold)
		{
			return {
				volume : Math.round((state.peerVolumes[props.id]+100) / 10)
			};
		}
		else
		{
			return { volume: 0 };
		}
	};

	return mapStateToProps;
};

export default connect(
	makeMapStateToProps
)(withStyles(styles)(Volume));
