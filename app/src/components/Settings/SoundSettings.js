import React from 'react';
import { connect } from 'react-redux';
import * as appPropTypes from '../appPropTypes';
import { withStyles } from '@material-ui/core/styles';
import { withRoomContext } from '../../RoomContext';
import * as settingsActions from '../../actions/settingsActions';
import PropTypes from 'prop-types';
import { useIntl } from 'react-intl';
import classnames from 'classnames';
import MenuItem from '@material-ui/core/MenuItem';
import FormHelperText from '@material-ui/core/FormHelperText';
import FormControl from '@material-ui/core/FormControl';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Select from '@material-ui/core/Select';
import Slider from '@material-ui/core/Slider';
import Typography from '@material-ui/core/Typography';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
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

const SoundSettings = ({
	setEchoCancellation,
	setAutoGainControl,
	setNoiseSuppression,
	setVoiceActivatedUnmute,
	roomClient,
	me,
	volume,
	settings,
	classes,
	onToggleNotificationSounds
}) =>
{
	const intl = useIntl();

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
					<FormHelperText>
						{ audioDevices.length > 0 ?
							intl.formatMessage({
								id             : 'settings.selectAudio',
								defaultMessage : 'Select audio input device'
							})
							:
							intl.formatMessage({
								id             : 'settings.cantSelectAudio',
								defaultMessage : 'Unable to select audio input device'
							})
						}
					</FormHelperText>
					<Select
						value={settings.selectedAudioDevice || ''}
						onChange={(event) =>
						{
							if (event.target.value)
								roomClient.updateMic({ restart: true, newDeviceId: event.target.value });
						}}
						displayEmpty
						name={intl.formatMessage({
							id             : 'settings.audio',
							defaultMessage : 'Audio input device'
						})}
						autoWidth
						className={classes.selectEmpty}
						disabled={audioDevices.length === 0 || me.audioInProgress}
					>
						{ audioDevices.map((audio, index) =>
						{
							return (
								<MenuItem key={index} value={audio.deviceId}>{audio.label==='' ? index+1 : audio.label }</MenuItem>
							);
						})}
					</Select>
				</FormControl>
				<br/>
				{ 'audioOutputSupportedBrowsers' in window.config &&
				window.config.audioOutputSupportedBrowsers.includes(me.browser.name) &&
				<FormControl className={classes.formControl}>
					<FormHelperText>
						{ audioOutputDevices.length > 0 ?
							intl.formatMessage({
								id             : 'settings.selectAudioOutput',
								defaultMessage : 'Select audio output device'
							})
							:
							intl.formatMessage({
								id             : 'settings.cantSelectAudioOutput',
								defaultMessage : 'Unable to select audio output device'
							})
						}
					</FormHelperText>
					<Select
						value={settings.selectedAudioOutputDevice || ''}
						onChange={(event) =>
						{
							if (event.target.value)
								roomClient.changeAudioOutputDevice(event.target.value);
						}}
						displayEmpty
						name={intl.formatMessage({
							id             : 'settings.audioOutput',
							defaultMessage : 'Audio output device'
						})}
						autoWidth
						className={classes.selectEmpty}
						disabled={audioOutputDevices.length === 0 || me.audioOutputInProgress}
					>
						{ audioOutputDevices.map((audioOutput, index) =>
						{
							return (
								<MenuItem
									key={index}
									value={audioOutput.deviceId}
								>
									{audioOutput.label}
								</MenuItem>
							);
						})}
					</Select>
				</FormControl>
				}
				<br/>
				<FormControlLabel
					className={classnames(classes.setting, classes.switchLabel)}
					control={
						<Switch color='secondary'
							checked={settings.echoCancellation}
							onChange={
								(event) =>
								{
									setEchoCancellation(event.target.checked);
									roomClient.updateMic();
								}}
						/>}
					labelPlacement='start'
					label={intl.formatMessage({
						id             : 'settings.echoCancellation',
						defaultMessage : 'Echo cancellation'
					})}
				/>
				<FormControlLabel
					className={classnames(classes.setting, classes.switchLabel)}
					control={
						<Switch color='secondary'
							checked={settings.autoGainControl} onChange={
								(event) =>
								{
									setAutoGainControl(event.target.checked);
									roomClient.updateMic();
								}}
						/>}
					labelPlacement='start'
					label={intl.formatMessage({
						id             : 'settings.autoGainControl',
						defaultMessage : 'Auto gain control'
					})}
				/>
				<FormControlLabel
					className={classnames(classes.setting, classes.switchLabel)}
					control={
						<Switch color='secondary'
							checked={settings.noiseSuppression} onChange={
								(event) =>
								{
									setNoiseSuppression(event.target.checked);
									roomClient.updateMic();
								}}
						/>}
					labelPlacement='start'
					label={intl.formatMessage({
						id             : 'settings.noiseSuppression',
						defaultMessage : 'Noise suppression'
					})}
				/>
				<FormControlLabel
					className={classnames(classes.setting, classes.switchLabel)}
					control={
						<Switch color='secondary'
							checked={settings.voiceActivatedUnmute} onChange={
								(event) =>
								{
									setVoiceActivatedUnmute(event.target.checked);
								}}
						/>}
					labelPlacement='start'
					label={intl.formatMessage({
						id             : 'settings.voiceActivatedUnmute',
						defaultMessage : 'Voice activated unmute'
					})}
				/>
				<FormControlLabel
					className={classnames(classes.setting, classes.switchLabel)}
					control={<Switch checked={settings.notificationSounds} onChange={onToggleNotificationSounds} value='notificationSounds' />}
					labelPlacement='start'
					label={intl.formatMessage({
						id             : 'settings.notificationSounds',
						defaultMessage : 'Notification sounds'
					})}
				/>
				<List component='div'>
					<ListItem className={classes.nested}>
						<Typography gutterBottom>
							{
								intl.formatMessage({
									id             : 'settings.noiseThreshold',
									defaultMessage : 'Noise threshold'
								})
							}:
						</Typography>
						<NoiseSlider className={classnames(classes.slider, classnames.setting)}
							key={'noise-threshold-slider'}
							min={-100}
							value={settings.noiseThreshold}
							max={0}
							valueLabelDisplay={'auto'}
							onChange={(event, value) =>
							{
								roomClient._setNoiseThreshold(value);
							}}
							marks={[ { value: volume, label: `${volume} dB` } ]}
						/>
					</ListItem>
				</List>
			</form>
		</React.Fragment>
	);
};

SoundSettings.propTypes =
	{
		roomClient                 : PropTypes.any.isRequired,
		setEchoCancellation        : PropTypes.func.isRequired,
		setAutoGainControl         : PropTypes.func.isRequired,
		setNoiseSuppression        : PropTypes.func.isRequired,
		setVoiceActivatedUnmute    : PropTypes.func.isRequired,
		me                         : appPropTypes.Me.isRequired,
		volume                     : PropTypes.number,
		settings                   : PropTypes.object.isRequired,
		classes                    : PropTypes.object.isRequired,
		onToggleNotificationSounds : PropTypes.func.isRequired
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
	setEchoCancellation        : settingsActions.setEchoCancellation,
	setAutoGainControl         : settingsActions.setAutoGainControl,
	setNoiseSuppression        : settingsActions.setNoiseSuppression,
	setVoiceActivatedUnmute    : settingsActions.setVoiceActivatedUnmute,
	onToggleNotificationSounds : PropTypes.func.isRequired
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
)(withStyles(styles)(SoundSettings)));