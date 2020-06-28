import React from 'react';
import { withStyles } from '@material-ui/core/styles';
import { withRoomContext } from '../../RoomContext';
import PropTypes from 'prop-types';
import { useIntl, FormattedMessage } from 'react-intl';
import DialogContentText from '@material-ui/core/DialogContentText';
import MuiDialogContent from '@material-ui/core/DialogContent';
import Grid from '@material-ui/core/Grid/Grid';
import NuupImage from '../General/NuupImage';
import NuupTitle from '../General/NuupTitle';
import TextField from '@material-ui/core/TextField';
import InputRoom from '../Home/Input';
import BottomNavigation from '@material-ui/core/BottomNavigation';
import BottomNavigationAction from '@material-ui/core/BottomNavigationAction';
import { Mic, Home, Videocam } from '@material-ui/icons';
import Loading from '../General/Loading';
import ShareIcon from '@material-ui/icons/Share';
import * as roomActions from '../../actions/roomActions';
import { connect } from 'react-redux';
import ShareMeet from '../Room/ShareMeet';
import * as settingsActions from '../../actions/settingsActions';

const styles = (theme) =>
	({
		dialogPaper :
		{
			width                          : '30vw',
			padding                        : theme.spacing(2),
			[theme.breakpoints.down('lg')] :
			{
				width : '40vw'
			},
			[theme.breakpoints.down('md')] :
			{
				width : '50vw'
			},
			[theme.breakpoints.down('sm')] :
			{
				width : '70vw'
			},
			[theme.breakpoints.down('xs')] :
			{
				width : '90vw'
			}
		},
		logo :
		{
			display       : 'block',
			paddingBottom : '1vh'
		},
		loginButton :
		{
			position : 'absolute',
			right    : theme.spacing(2),
			top      : theme.spacing(2),
			padding  : 0
		},
		largeIcon :
		{
			fontSize : '2em'
		},
		largeAvatar :
		{
			width  : 50,
			height : 50
		},
		green :
		{
			color : 'rgba(0, 153, 0, 1)'
		},
		red :
		{
			color : 'rgba(153, 0, 0, 1)'
		},
		icons : {
			width : '100%'
		}
	});

const DialogContent = withStyles((theme) => ({
	root :
	{
		padding : theme.spacing(2)
	}
}))(MuiDialogContent);

const JoinDialog = ({
	roomClient,
	room,
	displayName,
	classes,
	roomId,
	displayNameInProgress,
	changeDisplayName,
	setShareOpen
}) =>
{
	const intl = useIntl();
	const [ valueSelect, setValue ] = React.useState(-1);

	const handleKeyDown = (event) =>
	{
		const { key } = event;

		switch (key)
		{
			case 'Enter':
			case 'Escape':
			{
				if (displayName === '')
					changeDisplayName('Guest');
				if (room.inLobby)
					roomClient.changeDisplayName(displayName);
				break;
			}
			default:
				break;
		}
	};

	return (
		<Grid container direction='row' spacing={4} justify='flex-start' alignItems='flex-start'>
			<Grid container item md={5}>
				<NuupTitle/>
				<DialogContentText style={{ 'padding-left': '10px', width: '100%' }} fullWidth>
					<FormattedMessage
						id='room.roomReady'
						defaultMessage={
							'The room is ready'
						}
					/>
				</DialogContentText>
				<DialogContent>
					<Grid container>
						<Grid container md={12} spacing={1} alignItems='flex-end'>
							<TextField
								id='displayname'
								label={intl.formatMessage({
									id             : 'label.yourName',
									defaultMessage : 'Your name'
								})}
								value={displayName}
								variant='outlined'
								margin='normal'
								disabled={displayNameInProgress}
								onChange={(event) =>
								{
									const { value } = event.target;

									changeDisplayName(value);
								}}
								onKeyDown={handleKeyDown}
								onBlur={() =>
								{
									if (displayName === '')
										changeDisplayName('Guest');
									if (room.inLobby)
										roomClient.changeDisplayName(displayName);
								}}
								fullWidth
							/>
						</Grid>

						<Grid container md={12} spacing={1} alignItems='flex-end' style={{ 'padding-top': '30px' }}>
							<InputRoom
								roomId={roomId}
								disabled
								value={roomId}
								button
								buttonText={
									<FormattedMessage
										id='room.join'
										defaultMessage='Join'
									/>
								}
								onClick={() =>
								{
									roomClient.join({ roomId, joinVideo: false });
									setValue(2);
								}}
							/>
						</Grid>
					</Grid>
				</DialogContent>
				{ room.inLobby ?
					<DialogContent>
						<DialogContentText
							className={classes.green}
							gutterBottom
							variant='h6'
							style={{ fontWeight: '600' }}
							align='center'
						>
							<FormattedMessage
								id='room.prepareRoom'
								defaultMessage='Prepare Room'
							/>
						</DialogContentText>
						{ room.signInRequired ?
							<DialogContentText
								gutterBottom
								variant='h5'
								style={{ fontWeight: '600' }}
							>
								<FormattedMessage
									id='room.emptyRequireLogin'
									defaultMessage={
										`The room is empty! You can Log In to start 
										the meeting or wait until the host joins`
									}
								/>
							</DialogContentText>
							:
							<DialogContentText
								gutterBottom
								variant='h5'
								style={{ fontWeight: '600' }}
							>
								<FormattedMessage
									id='room.locketWait'
									defaultMessage='The room is Private, awaiting approval ...'
								/>
							</DialogContentText>
						}
					</DialogContent> : ''
				}
				<BottomNavigation
					value={valueSelect}
					onChange={(event, newValue) =>
					{
						setValue(newValue);
						if (newValue === 0)
						{
							window.location.href = '/';
						}
						if (newValue === 1)
						{
							setTimeout(() =>
							{
								roomClient.join({ roomId, joinVideo: false });
							}, 500);
						}
						if (newValue === 2)
						{
							setTimeout(() =>
							{
								roomClient.join({ roomId, joinVideo: true });
							}, 500);
						}

						if (newValue === 3)
						{
							setShareOpen(true);
						}
					}}
					showLabels
					className={classes.icons}
				>
					<BottomNavigationAction
						label={
							<FormattedMessage
								id='room.returnToHome'
								defaultMessage='Return to Home'
							/>
						}
						icon={<Home />}
					/>
					<BottomNavigationAction style={{ 'display': 'none' }} disabled={valueSelect>0 && valueSelect < 3} label='Join with Mic' icon={<Mic />} />
					<BottomNavigationAction style={{ 'display': 'none' }} disabled={valueSelect>0 && valueSelect < 3} label='Join with Camera' icon={<Videocam />} />
					<BottomNavigationAction
						label={
							<FormattedMessage
								id='tooltip.shareMeet'
								defaultMessage='Share Meet'
							/>
						}
						icon={<ShareIcon />}
					/>
				</BottomNavigation>
				{(valueSelect === 1 || valueSelect === 2) &&
					<Loading/>
				}
				{(valueSelect === 3 || valueSelect === -1) &&
					<ShareMeet/>
				}
			</Grid>
			<Grid container item md={7} style={{ 'padding-top': '60px' }}>
				<NuupImage/>
			</Grid>
		</Grid>
	);
};

JoinDialog.propTypes =
{
	roomClient            : PropTypes.any.isRequired,
	room                  : PropTypes.object.isRequired,
	roomId                : PropTypes.string.isRequired,
	displayName           : PropTypes.string.isRequired,
	displayNameInProgress : PropTypes.bool.isRequired,
	loginEnabled          : PropTypes.bool.isRequired,
	loggedIn              : PropTypes.bool.isRequired,
	myPicture             : PropTypes.string,
	changeDisplayName     : PropTypes.func.isRequired,
	classes               : PropTypes.object.isRequired,
	setShareOpen          : PropTypes.any.isRequired
};

const mapStateToProps = (state) =>
{
	return {
		room                  : state.room,
		displayName           : state.settings.displayName,
		displayNameInProgress : state.me.displayNameInProgress,
		loginEnabled          : state.me.loginEnabled,
		loggedIn              : state.me.loggedIn,
		myPicture             : state.me.picture
	};
};

const mapDispatchToProps = (dispatch) =>
	({
		setShareOpen : (shareOpen) =>
		{
			dispatch(roomActions.setShareOpen(shareOpen));
		},
		changeDisplayName : (displayName) =>
		{
			dispatch(settingsActions.setDisplayName(displayName));
		}
	});

export default withRoomContext(connect(
	mapStateToProps,
	mapDispatchToProps,
	null,
	{
		areStatesEqual : (next, prev) =>
		{
			return (
				prev.room.inLobby === next.room.inLobby &&
				prev.room.signInRequired === next.room.signInRequired &&
				prev.room.overRoomLimit === next.room.overRoomLimit &&
				prev.settings.displayName === next.settings.displayName &&
				prev.me.displayNameInProgress === next.me.displayNameInProgress &&
				prev.me.loginEnabled === next.me.loginEnabled &&
				prev.me.loggedIn === next.me.loggedIn &&
				prev.me.picture === next.me.picture
			);
		}
	}
)(withStyles(styles)(JoinDialog)));