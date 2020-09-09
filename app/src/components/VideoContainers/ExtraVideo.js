import React from 'react';
import classnames from 'classnames';
import { FormattedMessage, useIntl } from 'react-intl';
import Tooltip from '@material-ui/core/Tooltip';
import IconButton from '@material-ui/core/IconButton';
import VideoIcon from '@material-ui/icons/Videocam';
import Fab from '@material-ui/core/Fab';
import VideoView from './VideoView';

export default function ExtraVideo(props)
{
	const {
		producer,
		hover,
		activeSpeaker,
		setHover,
		spacingStyle,
		classes,
		style,
		smallContainer,
		settings,
		webcamTip,
		roomClient,
		advancedMode,
		me,
		videoVisible,
		mirror
	} = props.options;

	const intl = useIntl();

	let touchTimeout = null;

	return (
		<div key={producer.id}
			className={
				 classnames(
					 classes.root,
					 'webcam',
					 hover ? 'hover' : null,
					 activeSpeaker ? 'active-speaker' : null
				 )
			 }
			onMouseOver={() => setHover(true)}
			onMouseOut={() => setHover(false)}
			onTouchStart={() =>
			 {
				 if (touchTimeout)
					 clearTimeout(touchTimeout);

				 setHover(true);
			 }}
			onTouchEnd={() =>
			 {
				 if (touchTimeout)
					 clearTimeout(touchTimeout);

				 touchTimeout = setTimeout(() =>
				 {
					 setHover(false);
				 }, 2000);
			 }}
			style={spacingStyle}
		>
			<div className={classes.viewContainer} style={style}>
				<p className={
					classnames(
						classes.meTag,
						hover ? 'hover' : null,
						smallContainer ? 'smallContainer' : null
					)}
				>
					<FormattedMessage
						id='room.me'
						defaultMessage='ME'
					/>
				</p>
				<div
					className={classnames(
						classes.controls,
						settings.hiddenControls ? 'hide' : null,
						hover ? 'hover' : null
					)}
					onMouseOver={() => setHover(true)}
					onMouseOut={() => setHover(false)}
					onTouchStart={() =>
					{
						if (touchTimeout)
							clearTimeout(touchTimeout);

						setHover(true);
					}}
					onTouchEnd={() =>
					{
						if (touchTimeout)
							clearTimeout(touchTimeout);

						touchTimeout = setTimeout(() =>
						{
							setHover(false);
						}, 2000);
					}}
				>
					<Tooltip title={webcamTip} placement='left'>
						{ smallContainer ?
							<div>
								<IconButton
									aria-label={intl.formatMessage({
										id             : 'device.stopVideo',
										defaultMessage : 'Stop video'
									})}
									className={classes.smallContainer}
									disabled={!me.canSendWebcam || me.webcamInProgress}
									size='small'
									color='primary'
									onClick={() =>
									{
										roomClient.disableExtraVideo(producer.id);
									}}
								>
									<VideoIcon />

								</IconButton>
							</div>
							:
							<div>
								<Fab
									aria-label={intl.formatMessage({
										id             : 'device.stopVideo',
										defaultMessage : 'Stop video'
									})}
									className={classes.fab}
									disabled={!me.canSendWebcam || me.webcamInProgress}
									size={smallContainer ? 'small' : 'large'}
									onClick={() =>
									{
										roomClient.disableExtraVideo(producer.id);
									}}
								>
									<VideoIcon />
								</Fab>
							</div>
						}
					</Tooltip>
				</div>

				<VideoView
					isMe
					isExtraVideo
					advancedMode={advancedMode}
					peer={me}
					displayName={settings.displayName}
					showPeerInfo
					videoTrack={producer && producer.track}
					videoVisible={videoVisible}
					videoCodec={producer && producer.codec}
					onChangeDisplayName={(displayName) =>
					{
						roomClient.changeDisplayName(displayName);
					}}
					mirrorVideo={mirror}
				/>
			</div>
		</div>
	);
}