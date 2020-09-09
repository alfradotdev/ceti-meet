import React from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import classnames from 'classnames';

const Volume = (props) =>
{
	const {
		classes,
		volume,
		style,
		avatarHeight
	} = props;

	const containerHeight = style.height;
	const newVolumeSize = avatarHeight + (volume * (containerHeight * 0.02));
	const variance = containerHeight * 0.03;

	const borderSize = variance * ((newVolumeSize / avatarHeight) ** 4);
	const borderSizeBorder = variance * ((avatarHeight / newVolumeSize) ** 4);

	const volumeStyle = {
		transition      : 'all 0.25s',
		backgroundColor : window.avatar.volumeBackgroundColor,
		opacity         : 9 - ((volume / 10) * 0.7),
		width           : `${volume === 0 ? avatarHeight : newVolumeSize }px`,
		height          : `${volume === 0 ? avatarHeight : newVolumeSize }px`,
		border          : `${borderSize}px solid ${window.avatar.volumeBorderColor}`
	};

	const volumeBorderStyle = {
		transition      : 'all 1.5s',
		backgroundColor : 'transparent',
		opacity         : 7 - (volume / 10),
		width           : `${volume === 0 ? avatarHeight : newVolumeSize * 1.3 }px`,
		height          : `${volume === 0 ? avatarHeight : newVolumeSize * 1.3 }px`,
		border          : `${borderSizeBorder * 0.3}px solid ${window.avatar.volumeBackgroundColor}`
	};

	return (
		<React.Fragment>
			< div
				style={volumeBorderStyle}
				className={
					classnames(
						classes.volumeStyle
					)
				}
			/>
			< div
				style={volumeStyle}
				className={
					classnames(
						classes.volumeStyle
					)
				}
			/>
		</React.Fragment>
	);
};

Volume.propTypes =
{
	volume       : PropTypes.number,
	classes      : PropTypes.object.isRequired,
	style        : PropTypes.object.isRequired,
	avatarHeight : PropTypes.number.isRequired
};

const makeMapStateToProps = (initialState, props) =>
{
	const mapStateToProps = (state) =>
	{
		if (state.peerVolumes[props.id]>state.settings.noiseThreshold)
		{
			return {
				room   : state.room,
				volume : Math.round((state.peerVolumes[props.id]+100) / 10)
			};
		}
		else
		{
			return {
				room   : state.room,
				volume : 0
			};
		}
	};

	return mapStateToProps;
};

export default connect(
	makeMapStateToProps
)(Volume);
