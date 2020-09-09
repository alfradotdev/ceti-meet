import React, { useState } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import {
	lobbyPeersKeySelector,
	peersLengthSelector,
	raisedHandsSelector,
	makePermissionSelector
} from '../Selectors';
import { permissions } from '../../permissions';
import * as appPropTypes from '../appPropTypes';
import { withRoomContext } from '../../RoomContext';
import { withStyles } from '@material-ui/core/styles';
import * as toolareaActions from '../../actions/toolareaActions';
import { useIntl } from 'react-intl';
import classnames from 'classnames';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import MenuItem from '@material-ui/core/MenuItem';
import Menu from '@material-ui/core/Menu';
import Popover from '@material-ui/core/Popover';

import Avatar from '@material-ui/core/Avatar';
import Badge from '@material-ui/core/Badge';
import Paper from '@material-ui/core/Paper';
import AccountCircle from '@material-ui/icons/AccountCircle';
import FullScreenIcon from '@material-ui/icons/Fullscreen';
import FullScreenExitIcon from '@material-ui/icons/FullscreenExit';
import SecurityIcon from '@material-ui/icons/Security';
import VideoCallIcon from '@material-ui/icons/VideoCall';
import Tooltip from '@material-ui/core/Tooltip';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import InfoIcon from '@material-ui/icons/Info';
import Logo from '../General/Logo';
import ShareIcon from '@material-ui/icons/Share';
import IconButton from '@material-ui/core/IconButton';
import { Build } from '@material-ui/icons';
import ConfirmButton from '../General/ConfirmButton';
import * as settingsActions from '../../actions/settingsActions';
import * as roomActions from '../../actions/roomActions';
import PeopleAltIcon from '@material-ui/icons/PeopleAlt';
import BrushIcon from '@material-ui/icons/Brush';
import TuneIcon from '@material-ui/icons/Tune';
import AspectRatioIcon from '@material-ui/icons/AspectRatio';
import LockIcon from '@material-ui/icons/Lock';
import LockOpenIcon from '@material-ui/icons/LockOpen';
import HelpIcon from '@material-ui/icons/Help';
import ExpandLessIcon from '@material-ui/icons/ExpandLess';
import MoreIcon from '@material-ui/icons/MoreVert';
import Divider from '@material-ui/core/Divider';
import ViewComfyIcon from '@material-ui/icons/ViewComfy';
import CallToActionIcon from '@material-ui/icons/CallToAction';
import PhoneForwardedSharpIcon from '@material-ui/icons/PhoneForwardedSharp';

const styles = (theme) =>
	({
		persistentDrawerOpen :
		{
			position                       : 'absolute',
			width                          : 'calc(100% - 30vw)',
			marginLeft                     : '30vw',
			[theme.breakpoints.down('lg')] :
			{
				width      : 'calc(100% - 40vw)',
				marginLeft : '40vw'
			},
			[theme.breakpoints.down('md')] :
			{
				width      : 'calc(100% - 50vw)',
				marginLeft : '50vw'
			},
			[theme.breakpoints.down('sm')] :
			{
				width      : 'calc(100% - 70vw)',
				marginLeft : '70vw'
			},
			[theme.breakpoints.down('xs')] :
			{
				width      : 'calc(100% - 90vw)',
				marginLeft : '90vw'
			}
		},
		menuButton :
		{
			margin  : 0,
			padding : 0
		},
		logo :
		{
			display                      : 'none',
			marginLeft                   : 20,
			[theme.breakpoints.up('sm')] :
			{
				display : 'block'
			}
		},
		divider :
		{
			marginLeft : theme.spacing(3)
		},
		show :
		{
			opacity    : 1,
			transition : 'opacity .5s'
		},
		hide :
		{
			opacity    : 0,
			transition : 'opacity .5s'
		},
		grow :
		{
			flexGrow : 1
		},
		title :
		{
			display                      : 'none',
			marginLeft                   : 20,
			[theme.breakpoints.up('sm')] :
			{
				display : 'block'
			}
		},
		sectionDesktop : {
			display                      : 'none',
			[theme.breakpoints.up('md')] : {
				display : 'flex'
			}
		},
		sectionMobile : {
			display                      : 'flex',
			[theme.breakpoints.up('md')] : {
				display : 'none'
			}
		},
		actionButton :
		{
			margin  : theme.spacing(1, 0),
			padding : theme.spacing(0, 1)
		},
		disabledButton :
		{
			margin : theme.spacing(1, 0)
		},
		green :
		{
			color : 'rgba(0, 153, 0, 1)'
		},
		moreAction :
		{
			margin : theme.spacing(0.5, 0, 0.5, 1.5)
		},
		leaveRoom :
		{
			margin          : theme.spacing(1, 0),
			padding         : theme.spacing(0, 1),
			backgroundColor :	'red',
			width        			: '30px',
			height       			: '30px',
			borderRadius 			: '15px'
		},
		small : {
			width  : theme.spacing(3),
			height : theme.spacing(3)
		},
		speedDial : {
			position                                                   : 'absolute',
			'&.MuiSpeedDial-directionUp, &.MuiSpeedDial-directionLeft' : {
				bottom : theme.spacing(2),
				right  : theme.spacing(2)
			},
			'&.MuiSpeedDial-directionDown, &.MuiSpeedDial-directionRight' : {
				top  : theme.spacing(2),
				left : theme.spacing(2)
			},
			top   : '0px',
			color : 'red'
		}
	});

const PulsingBadge = withStyles((theme) =>
	({
		badge :
		{
			backgroundColor : theme.palette.secondary.main,
			'&::after'      :
			{
				position     : 'absolute',
				width        : '100%',
				height       : '100%',
				borderRadius : '50%',
				animation    : '$ripple 1.2s infinite ease-in-out',
				border       : `3px solid ${theme.palette.secondary.main}`,
				content      : '""'
			}
		},
		'@keyframes ripple' :
		{
			'0%' :
			{
				transform : 'scale(.8)',
				opacity   : 1
			},
			'100%' :
			{
				transform : 'scale(2.4)',
				opacity   : 0
			}
		}
	}))(Badge);

const TopBar = (props) =>
{
	const intl = useIntl();

	const [ mobileMoreAnchorEl, setMobileMoreAnchorEl ] = useState(null);
	const [ anchorEl, setAnchorEl ] = useState(null);
	const [ currentMenu, setCurrentMenu ] = useState(null);

	const handleExited = () =>
	{
		setCurrentMenu(null);
	};

	const handleMobileMenuOpen = (event) =>
	{
		setMobileMoreAnchorEl(event.currentTarget);
	};

	const handleMobileMenuClose = () =>
	{
		setMobileMoreAnchorEl(null);
	};

	const handleMenuOpen = (event, menu) =>
	{
		setAnchorEl(event.currentTarget);
		setCurrentMenu(menu);
	};

	const handleMenuClose = () =>
	{
		setAnchorEl(null);

		handleMobileMenuClose();
	};

	const {
		roomClient,
		room,
		peersLength,
		lobbyPeers,
		permanentTopBar,
		myPicture,
		loggedIn,
		loginEnabled,
		fullscreenEnabled,
		fullscreen,
		onFullscreen,
		setSettingsOpen,
		setMeetingTheme,
		setPermanentHideTopBar,
		setShareOpen,
		setExtraVideoOpen,
		setAboutOpen,
		setLockDialogOpen,
		openUsersTab,
		canPromote,
		classes,
		handleChangeMode,
		handleChangeAspectRatio,
		settings,
		onToggleButtonControlBar,
		onToggleHiddenControls
	} = props;

	const isHome = room.state === 'connecting' || room.state === 'new';

	const isMenuOpen = Boolean(anchorEl);
	const isMobileMenuOpen = Boolean(mobileMoreAnchorEl);

	const fnButton = (options) =>
	{
		const disabled = typeof options.disabled == 'undefined' ? false : options.disabled;

		const toolTip = intl.formatMessage({
			id             : options.id,
			defaultMessage : options.defaultMessage
		});

		const style = typeof options.style != 'undefined' ? options.style : {};

		return {
			menuIcon : (
				<MenuItem
					style={style}
					aria-label={toolTip}
					onClick={(event) =>
					{
						event.stopPropagation();
						handleMenuClose();
						setTimeout(options.onClick, 0);
					}}
					disabled={disabled}
				>
					{options.icon}
					<p className={classes.moreAction}>{toolTip}</p>
				</MenuItem>
			),
			toolTip : (
				<Tooltip title={toolTip} disabled={disabled} style={style}>
					<span className={classes.disabledButton}>
						<IconButton
							aria-label={toolTip}
							className={classes.actionButton}
							color='inherit'
							onClick={options.onClick}
						>
							{options.icon}
						</IconButton>
					</span>
				</Tooltip>
			)
		};
	};

	const participantButton = fnButton({
		id             : 'tooltip.participants',
		defaultMessage : 'Participants',
		onClick        : () => { openUsersTab(); },
		icon           : <Badge color='primary' badgeContent={peersLength}><PeopleAltIcon /></Badge>
	});

	const layoutButton = fnButton({
		id             : `tooltip.${room.mode === 'speakerView' ? 'grid' : 'speaker'}View`,
		defaultMessage : `${room.mode === 'speakerView' ? 'Grid' : 'Speaker'} View`,
		onClick        : () => { handleChangeMode(room.mode === 'speakerView' ? 'democratic' : 'speakerView'); },
		icon           : <Badge color='primary'>{room.mode === 'speakerView' ? <ViewComfyIcon /> : <CallToActionIcon />}</Badge>,
		style         	: {
			transform : `scale(1.1) rotate(${!room.permanentHideTopBar ? '180' : '0'}deg)`
		}
	});

	const loginButton = fnButton({
		id             : `tooltip.${loggedIn ? 'logout' : 'login'}`,
		defaultMessage : `${loggedIn ? 'Log out' : 'Log in'}`,
		onClick        : () => { loggedIn ? roomClient.logout() : roomClient.login(); },
		icon           : myPicture ? <Avatar src={myPicture} /> : <AccountCircle className={loggedIn ? classes.green : null} />
	});

	const settingsButton = fnButton({
		id             : 'tooltip.settings',
		defaultMessage : 'Settings',
		onClick        : () => { setSettingsOpen(!room.settingsOpen); },
		icon           : <Build />
	});

	const changeTheme = fnButton({
		id             : `tooltip.${window.getTheme() === 'dark' ? 'default' : 'dark'}Theme`,
		defaultMessage : window.getTheme() === 'dark' ? 'Default Theme' : 'Dark Theme',
		onClick        : () =>
		{
			window.setTheme();
			setMeetingTheme(window.getTheme());
		},
		icon : <BrushIcon/>
	});

	const hideTopBar = fnButton({
		id             : `tooltip.${room.permanentHideTopBar ? 'show' : 'hide'}TopBar`,
		defaultMessage : `${room.permanentHideTopBar ? 'Show' : 'Hide'} top bar`,
		onClick        : () => { setPermanentHideTopBar(!room.permanentHideTopBar); },
		icon           : room.permanentHideTopBar ? <ExpandMoreIcon/> : <ExpandLessIcon/>,
		style         	: {
			marginLeft : '-20px'
		}
	});

	const showLobby = fnButton({
		id             : 'tooltip.lobby',
		defaultMessage : 'Show lobby',
		onClick        : () => { setLockDialogOpen(!room.lockDialogOpen); },
		icon           : <PulsingBadge color='secondary' badgeContent={lobbyPeers.length}><SecurityIcon /></PulsingBadge>,
		disabled       : !canPromote
	});

	const separateControlsButton = fnButton({
		id             : `tooltip.${settings.buttonControlBar ? 'couple' : 'separate'}Control`,
		defaultMessage : `${settings.buttonControlBar ? 'Couple' : 'Separate' } Control`,
		onClick        : () => { onToggleButtonControlBar(); },
		icon           : <TuneIcon/>
	});

	const autoHideControlsButton = fnButton({
		id             : `tooltip.${settings.hiddenControls ? 'show' : 'hidden'}Control`,
		defaultMessage : `${settings.hiddenControls ? 'Show' : 'Hidden' } Controls`,
		onClick        : () => { onToggleHiddenControls(); },
		icon           : <TuneIcon/>
	});

	const aspectRatio = fnButton({
		id             : 'tooltip.aspectRatio',
		defaultMessage : 'Aspect Ratio',
		onClick        : () => { handleChangeAspectRatio(settings.aspectRatio === 1.777 ? 1.333 : 1.777); },
		icon           : (
			<React.Fragment>
				<AspectRatioIcon/>
				<span style={{ paddingLeft: '10px' }}>{settings.aspectRatio === 1.777 ? '4:3' : '16:19'}</span>
			</React.Fragment>
		)
	});

	const about = fnButton({
		id             : 'room.about',
		defaultMessage : 'About',
		onClick        : () => { setAboutOpen(!room.aboutOpen); },
		icon           : <InfoIcon/>
	});

	const addVideo = fnButton({
		id             : 'room.label.addVideo',
		defaultMessage : 'Add video',
		onClick        : () => { setExtraVideoOpen(!room.extraVideoOpen); },
		icon           : <VideoCallIcon/>
	});

	const shareMeet = fnButton({
		id             : 'tooltip.shareMeet',
		defaultMessage : 'Share Meet',
		onClick        : () => { setShareOpen(!room.shareOpen); },
		icon           : <ShareIcon/>
	});

	const closeMeet = fnButton({
		id             : 'tooltip.leave',
		defaultMessage : 'Leave',
		onClick        : () => { roomClient.close(); },
		icon           : <PhoneForwardedSharpIcon/>
	});

	const fullScreen = fnButton({
		id             : 'tooltip.enterFullscreen',
		defaultMessage : 'Enter fullscreen',
		onClick        : () => { onFullscreen(); },
		icon           : fullscreen ? <FullScreenExitIcon /> : <FullScreenIcon />
	});

	const lockRoom = fnButton({
		id             : `tooltip.${room.locked ? 'unLock' : 'lock'}Room`,
		defaultMessage : `${room.locked ? 'Unlock' : 'Lock'} Room`,
		onClick        : () => { room.locked ? roomClient.unlockRoom() : roomClient.lockRoom(); },
		icon           : room.locked ? <LockIcon/> : <LockOpenIcon/>
	});

	const supportButton = fnButton({
		id             : 'app.support',
		defaultMessage : 'Support',
		onClick        : () =>
		{
			if (typeof window.Ceti != 'undefined' && typeof window.Ceti.showMessenger() != 'undefined')
			{
				window.Ceti.showMessenger();
			}
		},
		icon : <HelpIcon/>
	});

	const menu = (
		<Paper>
			{(room.permanentHideTopBar && (isHome ? loginEnabled : true)) &&
				<React.Fragment>
					{!isHome && layoutButton.toolTip}
					{!isHome && lobbyPeers.length > 0 && showLobby.toolTip}
					{!isHome && participantButton.toolTip}
					{loginEnabled && loginButton.toolTip}
					<Divider />
					<Divider />
				</React.Fragment>
			}
			{!isHome &&
				<React.Fragment>
					{settingsButton.menuIcon}
					{fullscreenEnabled && fullScreen.menuIcon}
				</React.Fragment>
			}
			{room.name !== '' && shareMeet.menuIcon}
			{!isHome && lockRoom.menuIcon}
			<Divider />
			<Divider />
			{changeTheme.menuIcon}
			{!isHome &&
				<React.Fragment>
					{separateControlsButton.menuIcon}
					{autoHideControlsButton.menuIcon}
					{aspectRatio.menuIcon}
					{addVideo.menuIcon}
				</React.Fragment>
			}

			{supportButton.menuIcon}
			{!isHome && about.menuIcon}
			{!isHome && closeMeet.menuIcon}
		</Paper>
	);

	const style = !room.permanentHideTopBar ? {
		backgroundColor : window.meetingTheme(window.getTheme()).topBarrColor
	} : {
		backgroundColor : 'transparent',
		border          : 'unset',
		boxShadow       : 'unset'
	};

	const styleLeft = {
		backgroundColor : 'transparent',
		border          : 'unset',
		boxShadow       : 'unset',
		position        : 'absolute',
		left           	: 0,
		width          	: 'auto'
	};

	const styleRight = {
		backgroundColor : 'transparent',
		border          : 'unset',
		boxShadow       : 'unset',
		position        : 'absolute',
		right          	: '0',
		width          	: 'auto'
	};

	const toolBar = (position='left') =>
	{
		return (
			<Toolbar>
				{(!isHome && position === 'left') && hideTopBar.toolTip}
				{!room.permanentHideTopBar &&
				<Logo
					room={room}
					withTitle
				/>
				}
				<div className={classes.grow}/>
				<div className={classes.sectionDesktop}>
					<IconButton
						aria-owns={
							isMenuOpen &&
							currentMenu === 'moreActions' ?
								'material-appbar' : undefined
						}
						aria-haspopup
						onClick={(event) => handleMenuOpen(event, 'moreActions')}
						color='inherit'
					>
						<MoreIcon/>
					</IconButton>
					{!room.permanentHideTopBar &&
					<React.Fragment>
						{!isHome && settingsButton.toolTip}
						{!isHome && fullscreenEnabled && fullScreen.toolTip}
						{room.name !== '' && shareMeet.toolTip}
						{!isHome && lockRoom.toolTip}
					</React.Fragment>
					}
				</div>
				<div className={classes.sectionMobile}>
					<IconButton
						aria-haspopup
						onClick={handleMobileMenuOpen}
						color='inherit'
					>
						<MoreIcon/>
					</IconButton>
				</div>
				{(!isHome && lobbyPeers.length > 0) && showLobby.toolTip}
				{!room.permanentHideTopBar &&
				<React.Fragment>
					{!isHome && layoutButton.toolTip}
					{!isHome && participantButton.toolTip}
					{loginEnabled && loginButton.toolTip}
				</React.Fragment>
				}
				{(!isHome && !room.permanentHideTopBar) &&
				<React.Fragment>
					<div className={classes.divider}/>
					<IconButton
						aria-label={intl.formatMessage({
							id             : 'tooltip.leave',
							defaultMessage : 'Leave'
						})}
						className={classes.leaveRoom}
						color='inherit'
						onClick={() =>
						{
							roomClient.close();
						}}
					>
						<ConfirmButton
							onClick={() =>
							{
								roomClient.close();
							}}
							lockedRoom
							roomStatus={'locked'}
						/>
					</IconButton>
				</React.Fragment>
				}
			</Toolbar>
		);
	};

	const popover = (
		<Popover
			anchorEl={anchorEl}
			anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
			transformOrigin={{ vertical: 'top', horizontal: 'left' }}
			open={isMenuOpen}
			onClose={handleMenuClose}
			onExited={handleExited}
			getContentAnchorEl={null}
		>
			{currentMenu === 'moreActions' &&
			<Paper>{menu}</Paper>
			}
		</Popover>
	);

	const menuContainer = (
		<Menu
			anchorEl={mobileMoreAnchorEl}
			anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
			transformOrigin={{ vertical: 'bottom', horizontal: 'right' }}
			open={isMobileMenuOpen}
			onClose={handleMenuClose}
			getContentAnchorEl={null}
		>
			{menu}
		</Menu>
	);

	return (
		<React.Fragment>
			{room.permanentHideTopBar ?
				<React.Fragment>
					<AppBar
						style={styleLeft}
						position='fixed'
						hide
						className={classnames(
							room.toolbarsVisible || permanentTopBar ? classes.show : classes.hide
						)}
					>
						<Toolbar
							style={{ position: 'absolute' }}
						>
							{hideTopBar.toolTip}
							<Logo
								room={room}
								withTitle={false}
							/>
						</Toolbar>
					</AppBar>
					<AppBar
						style={styleRight}
						position='fixed'
						hide
						className={classnames(
							room.toolbarsVisible || permanentTopBar ? classes.show : classes.hide
						)}
					>
						{toolBar('right')}
					</AppBar>
					{popover}

					{menuContainer}
				</React.Fragment>
				:
				<React.Fragment>
					<AppBar
						style={style}
						position='fixed'
						hide
						className={classnames(
							room.toolbarsVisible || permanentTopBar ? classes.show : classes.hide
						)}
					>
						{toolBar()}
					</AppBar>

					{popover}

					{menuContainer}
				</React.Fragment>
			}
		</React.Fragment>
	);
};

TopBar.propTypes =
{
	roomClient               : PropTypes.object.isRequired,
	room                     : appPropTypes.Room.isRequired,
	isMobile                 : PropTypes.bool.isRequired,
	peersLength              : PropTypes.number,
	lobbyPeers               : PropTypes.array,
	permanentTopBar          : PropTypes.bool.isRequired,
	drawerOverlayed          : PropTypes.bool.isRequired,
	toolAreaOpen             : PropTypes.bool.isRequired,
	myPicture                : PropTypes.string,
	loggedIn                 : PropTypes.bool.isRequired,
	loginEnabled             : PropTypes.bool.isRequired,
	fullscreenEnabled        : PropTypes.bool,
	fullscreen               : PropTypes.bool,
	onFullscreen             : PropTypes.func.isRequired,
	setToolbarsVisible       : PropTypes.func.isRequired,
	setMeetingTheme          : PropTypes.func.isRequired,
	setPermanentHideTopBar   : PropTypes.func.isRequired,
	setSettingsOpen          : PropTypes.func.isRequired,
	setShareOpen             : PropTypes.func.isRequired,
	setExtraVideoOpen        : PropTypes.func.isRequired,
	setHelpOpen              : PropTypes.func.isRequired,
	setAboutOpen             : PropTypes.func.isRequired,
	setLockDialogOpen        : PropTypes.func.isRequired,
	toggleToolArea           : PropTypes.func.isRequired,
	openUsersTab             : PropTypes.func.isRequired,
	unread                   : PropTypes.number.isRequired,
	canProduceExtraVideo     : PropTypes.bool.isRequired,
	canLock                  : PropTypes.bool.isRequired,
	canPromote               : PropTypes.bool.isRequired,
	classes                  : PropTypes.object.isRequired,
	theme                    : PropTypes.object.isRequired,
	handleChangeMode         : PropTypes.func.isRequired,
	handleChangeAspectRatio  : PropTypes.func.isRequired,
	settings                 : PropTypes.object.isRequired,
	onToggleButtonControlBar : PropTypes.func.isRequired,
	onToggleHiddenControls  	: PropTypes.func.isRequired
};

const makeMapStateToProps = () =>
{
	const hasExtraVideoPermission =
		makePermissionSelector(permissions.EXTRA_VIDEO);

	const hasLockPermission =
		makePermissionSelector(permissions.CHANGE_ROOM_LOCK);

	const hasPromotionPermission =
		makePermissionSelector(permissions.PROMOTE_PEER);

	const mapStateToProps = (state) =>
		({
			room             : state.room,
			isMobile         : state.me.browser.platform === 'mobile',
			peersLength      : peersLengthSelector(state),
			lobbyPeers       : lobbyPeersKeySelector(state),
			permanentTopBar  : state.settings.permanentTopBar,
			buttonControlBar : state.settings.buttonControlBar,
			drawerOverlayed  : state.settings.drawerOverlayed,
			toolAreaOpen     : state.toolarea.toolAreaOpen,
			loggedIn         : state.me.loggedIn,
			loginEnabled     : state.me.loginEnabled,
			myPicture        : state.me.picture,
			unread           : state.toolarea.unreadMessages +
				state.toolarea.unreadFiles + raisedHandsSelector(state),
			canProduceExtraVideo : hasExtraVideoPermission(state),
			canLock              : hasLockPermission(state),
			canPromote           : hasPromotionPermission(state),
			settings             : state.settings
		});

	return mapStateToProps;
};

const mapDispatchToProps = (dispatch) =>
	({
		setToolbarsVisible : (visible) =>
		{
			dispatch(roomActions.setToolbarsVisible(visible));
		},
		setSettingsOpen : (settingsOpen) =>
		{
			dispatch(roomActions.setSettingsOpen(settingsOpen));
		},
		setShareOpen : (shareOpen) =>
		{
			dispatch(roomActions.setShareOpen(shareOpen));
		},
		setExtraVideoOpen : (extraVideoOpen) =>
		{
			dispatch(roomActions.setExtraVideoOpen(extraVideoOpen));
		},
		setHelpOpen : (helpOpen) =>
		{
			dispatch(roomActions.setHelpOpen(helpOpen));
		},
		setAboutOpen : (aboutOpen) =>
		{
			dispatch(roomActions.setAboutOpen(aboutOpen));
		},
		setLockDialogOpen : (lockDialogOpen) =>
		{
			dispatch(roomActions.setLockDialogOpen(lockDialogOpen));
		},
		toggleToolArea : () =>
		{
			dispatch(toolareaActions.toggleToolArea());
		},
		openUsersTab : () =>
		{
			dispatch(toolareaActions.openToolArea());
			dispatch(toolareaActions.setToolTab('users'));
		},
		handleChangeMode : (mode) =>
		{
			dispatch(roomActions.setDisplayMode(mode));
		},
		handleChangeAspectRatio : (ratio) =>
		{
			dispatch(settingsActions.setAspectRatio(ratio));
		},
		setMeetingTheme : (meetingTheme) =>
		{
			dispatch(roomActions.setMeetingTheme(meetingTheme));
		},
		setPermanentHideTopBar : (permanentHideTopBar) =>
		{
			dispatch(roomActions.setPermanentHideTopBar(permanentHideTopBar));
		},
		onToggleButtonControlBar : () =>
		{
			dispatch(settingsActions.toggleButtonControlBar());
		},
		onToggleHiddenControls : () =>
		{
			dispatch(settingsActions.toggleHiddenControls());
		}
	});

export default withRoomContext(connect(
	makeMapStateToProps,
	mapDispatchToProps,
	null,
	{
		areStatesEqual : (next, prev) =>
		{
			return (
				prev.room === next.room &&
				prev.peers === next.peers &&
				prev.lobbyPeers === next.lobbyPeers &&
				prev.settings.permanentTopBar === next.settings.permanentTopBar &&
				prev.settings.drawerOverlayed === next.settings.drawerOverlayed &&
				prev.me.loggedIn === next.me.loggedIn &&
				prev.me.browser === next.me.browser &&
				prev.me.loginEnabled === next.me.loginEnabled &&
				prev.me.picture === next.me.picture &&
				prev.me.roles === next.me.roles &&
				prev.toolarea.unreadMessages === next.toolarea.unreadMessages &&
				prev.toolarea.unreadFiles === next.toolarea.unreadFiles &&
				prev.toolarea.toolAreaOpen === next.toolarea.toolAreaOpen
			);
		}
	}
)(withStyles(styles, { withTheme: true })(TopBar)));
