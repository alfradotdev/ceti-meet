import React from 'react';
import { connect } from 'react-redux';
import * as appPropTypes from '../appPropTypes';
import { withStyles } from '@material-ui/core/styles';
import { withRoomContext } from '../../RoomContext';
import * as settingsActions from '../../actions/settingsActions';
import PropTypes from 'prop-types';
import { useIntl, FormattedMessage } from 'react-intl';
import classnames from 'classnames';
import MenuItem from '@material-ui/core/MenuItem';
import FormHelperText from '@material-ui/core/FormHelperText';
import FormControl from '@material-ui/core/FormControl';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Select from '@material-ui/core/Select';
import Slider from '@material-ui/core/Slider';
import Typography from '@material-ui/core/Typography';
import Collapse from '@material-ui/core/Collapse';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import ExpandLess from '@material-ui/icons/ExpandLess';
import ExpandMore from '@material-ui/icons/ExpandMore';
import Switch from '@material-ui/core/Switch';

const NoiseSlider = withStyles(
	{
		root :
			{
				color   : '#3880ff',
				height  : 2,
				padding : '15px 0'
			},
		track : {
			height : 2
		},
		rail : {
			height  : 2,
			opacity : 0.2
		},
		mark : {
			backgroundColor : '#bfbfbf',
			height          : 10,
			width           : 3,
			marginTop       : -3
		},
		markActive : {
			opacity         : 1,
			backgroundColor : 'currentColor'
		}
	})(Slider);

const styles = (theme) => ({
	setting :
		{
			padding : theme.spacing(2)
		},
	margin :
		{
			height : theme.spacing(3)
		},
	root : {
		width           : '100%',
		backgroundColor : theme.palette.background.paper
	},
	switchLabel : {
		justifyContent : 'space-between',
		flex           : 'auto',
		display        : 'flex',
		padding        : theme.spacing(1)
	},
	nested : {
		display       : 'block',
		paddingTop    : 0,
		paddingBottom : 0,
		paddingLeft   : '25px',
		paddingRight  : '25px'
	},
	formControl :
		{
			display : 'flex'
		}
});

const VideoSettings = ({
						   setEchoCancellation,
						   setAutoGainControl,
						   setNoiseSuppression,
						   setVoiceActivatedUnmute,
						   roomClient,
						   me,
						   volume,
						   settings,
						   classes
					   }) =>
{
	const intl = useIntl();

	const [ audioSettingsOpen, setAudioSettingsOpen ] = React.useState(false);
	const [ videoSettingsOpen, setVideoSettingsOpen ] = React.useState(false);

	const resolutions = [ {
		value : 'low',
		label : intl.formatMessage({
			id             : 'label.low',
			defaultMessage : 'Low'
		})
	},
	{
		value : 'medium',
		label : intl.formatMessage({
			id             : 'label.medium',
			defaultMessage : 'Medium'
		})
	},
	{
		value : 'high',
		label : intl.formatMessage({
			id             : 'label.high',
			defaultMessage : 'High (HD)'
		})
	},
	{
		value : 'veryhigh',
		label : intl.formatMessage({
			id             : 'label.veryHigh',
			defaultMessage : 'Very high (FHD)'
		})
	},
	{
		value : 'ultra',
		label : intl.formatMessage({
			id             : 'label.ultra',
			defaultMessage : 'Ultra (UHD)'
		})
	} ];

	let webcams;

	if (me.webcamDevices)
		webcams = Object.values(me.webcamDevices);
	else
		webcams = [];

	let audioDevices;

	if (me.audioDevices)
		audioDevices = Object.values(me.audioDevices);
	else
		audioDevices = [];

	let audioOutputDevices;

	if (me.audioOutputDevices)
		audioOutputDevices = Object.values(me.audioOutputDevices);
	else
		audioOutputDevices = [];

	return (
		<React.Fragment>
			<form className={classes.setting} autoComplete='off'>
				<FormControl className={classes.formControl}>
					<Select
						value={settings.selectedWebcam || ''}
						onChange={(event) =>
						{
							if (event.target.value)
							{
								roomClient.updateWebcam({
									restart     : true,
									newDeviceId : event.target.value
								});
							}
						}}
						displayEmpty
						name={intl.formatMessage({
							id             : 'settings.camera',
							defaultMessage : 'Camera'
						})}
						autoWidth
						className={classes.selectEmpty}
						disabled={webcams.length === 0 || me.webcamInProgress}
					>
						{ webcams.map((webcam, index) =>
						{
							return (
								<MenuItem key={index} value={webcam.deviceId}>{webcam.label}</MenuItem>
							);
						})}
					</Select>
					<FormHelperText>
						{ webcams.length > 0 ?
							intl.formatMessage({
								id             : 'settings.selectCamera',
								defaultMessage : 'Select video device'
							})
							:
							intl.formatMessage({
								id             : 'settings.cantSelectCamera',
								defaultMessage : 'Unable to select video device'
							})
						}
					</FormHelperText>
				</FormControl>
				<FormControl className={classes.formControl}>
					<Select
						value={settings.resolution || ''}
						onChange={(event) =>
						{
							if (event.target.value)
								roomClient.updateWebcam({ newResolution: event.target.value });
						}}
						name='Video resolution'
						autoWidth
						className={classes.selectEmpty}
					>
						{resolutions.map((resolution, index) =>
						{
							return (
								<MenuItem key={index} value={resolution.value}>
									{resolution.label}
								</MenuItem>
							);
						})}
					</Select>
					<FormHelperText>
						<FormattedMessage
							id='settings.resolution'
							defaultMessage='Select your video resolution'
						/>
					</FormHelperText>
				</FormControl>
				{ /*
					<FormControl className={classes.formControl}>
						<Select
							value={settings.frameRate || ''}
							onChange={(event) =>
							{
								if (event.target.value)
									roomClient.updateWebcam({ newFrameRate: event.target.value });
							}}
							name='Frame rate'
							autoWidth
							className={classes.selectEmpty}
						>
							{ [ 1, 5, 10, 15, 20, 25, 30 ].map((frameRate) =>
							{
								return (
									<MenuItem key={frameRate} value={frameRate}>
										{frameRate}
									</MenuItem>
								);
							})}
						</Select>
						<FormHelperText>
							<FormattedMessage
								id='settings.frameRate'
								defaultMessage='Select your video frame rate'
							/>
						</FormHelperText>
					</FormControl>
					<FormControl className={classes.formControl}>
						<Select
							value={settings.screenSharingResolution || ''}
							onChange={(event) =>
							{
								if (event.target.value)
									roomClient.updateScreenSharing({ newResolution: event.target.value });
							}}
							name='Screen sharing resolution'
							autoWidth
							className={classes.selectEmpty}
						>
							{resolutions.map((resolution, index) =>
							{
								return (
									<MenuItem key={index} value={resolution.value}>
										{resolution.label}
									</MenuItem>
								);
							})}
						</Select>
						<FormHelperText>
							<FormattedMessage
								id='settings.screenSharingResolution'
								defaultMessage='Select your screen sharing resolution'
							/>
						</FormHelperText>
					</FormControl>
				*/ }
				<FormControl className={classes.formControl}>
					<Select
						value={settings.screenSharingFrameRate || ''}
						onChange={(event) =>
						{
							if (event.target.value)
								roomClient.updateScreenSharing({ newFrameRate: event.target.value });
						}}
						name='Frame rate'
						autoWidth
						className={classes.selectEmpty}
					>
						{ [ 1, 5, 10, 15, 20, 25, 30 ].map((screenSharingFrameRate) =>
						{
							return (
								<MenuItem key={screenSharingFrameRate} value={screenSharingFrameRate}>
									{screenSharingFrameRate}
								</MenuItem>
							);
						})}
					</Select>
					<FormHelperText>
						<FormattedMessage
							id='settings.screenSharingFrameRate'
							defaultMessage='Select your screen sharing frame rate'
						/>
					</FormHelperText>
				</FormControl>
				<FormControl className={classes.formControl}>
					<Select
						value={settings.lastN || ''}
						onChange={(event) =>
						{
							if (event.target.value)
								roomClient.changeMaxSpotlights(event.target.value);
						}}
						name='Last N'
						autoWidth
						className={classes.selectEmpty}
					>
						{ Array.from(
							{ length: window.config.maxLastN || 10 },
							(_, i) => i + 1
						).map((lastN) =>
						{
							return (
								<MenuItem key={lastN} value={lastN}>
									{lastN}
								</MenuItem>
							);
						})}
					</Select>
					<FormHelperText>
						<FormattedMessage
							id='settings.lastn'
							defaultMessage='Number of visible videos'
						/>
					</FormHelperText>
				</FormControl>
			</form>
		</React.Fragment>
	);
};

VideoSettings.propTypes =
	{
		roomClient              : PropTypes.any.isRequired,
		setEchoCancellation     : PropTypes.func.isRequired,
		setAutoGainControl      : PropTypes.func.isRequired,
		setNoiseSuppression     : PropTypes.func.isRequired,
		setVoiceActivatedUnmute : PropTypes.func.isRequired,
		me                      : appPropTypes.Me.isRequired,
		volume                  : PropTypes.number,
		settings                : PropTypes.object.isRequired,
		classes                 : PropTypes.object.isRequired
	};

const mapStateToProps = (state) =>
{
	return {
		me       : state.me,
		volume   : state.peerVolumes[state.me.id],
		settings : state.settings
	};
};

const mapDispatchToProps = {
	setEchoCancellation     : settingsActions.setEchoCancellation,
	setAutoGainControl      : settingsActions.setAutoGainControl,
	setNoiseSuppression     : settingsActions.setNoiseSuppression,
	setVoiceActivatedUnmute : settingsActions.setVoiceActivatedUnmute
};

export default withRoomContext(connect(
	mapStateToProps,
	mapDispatchToProps,
	null,
	{
		areStatesEqual : (next, prev) =>
		{
			return (
				prev.me === next.me &&
				prev.settings === next.settings &&
				prev.peerVolumes[prev.me.id] === next[next.me.id]
			);
		}
	}
)(withStyles(styles)(VideoSettings)));