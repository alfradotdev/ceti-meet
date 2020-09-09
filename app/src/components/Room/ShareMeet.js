import React from 'react';
import { connect } from 'react-redux';
import { withStyles } from '@material-ui/core/styles';
import * as roomActions from '../../actions/roomActions';
import PropTypes from 'prop-types';
import Dialog from '@material-ui/core/Dialog';
import DialogTitle from '@material-ui/core/DialogTitle';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import { useIntl } from 'react-intl';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import FileCopyIcon from '@material-ui/icons/FileCopy';
import Button from '@material-ui/core/Button';
import Popover from '@material-ui/core/Popover';
import Alert from '@material-ui/lab/Alert';
import DialogContentText from '@material-ui/core/DialogContentText';

const styles = (theme) =>
	({
		dialogPaper :
		{
			width                          : '30vw',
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
		tabsHeader :
		{
			flexGrow : 1
		},
		copy : {
			width           : '100%',
			height       			: '50px',
			borderRadius    : '0',
			color           : '#212526',
			backgroundColor : '#ffffff',
			borderColor     : '#ffffff',
			border       			: '0px',
			boxShadow     		: '0px 0px 0px 0px transparent',
			'&:focus'       : {
				borderRadius    : '0',
				color           : '#212526',
				backgroundColor : '#ded7d7',
				borderColor     : '#ded7d7',
				border       			: '0px',
				boxShadow     		: '0px 0px 0px 0px transparent'

			}
		},
		button : {
			margin : theme.spacing(1)
		}
	});

const ShareMeet = ({
	shareOpen,
	handleCloseShare,
	classes,
	meetDescription
}) =>
{
	const intl = useIntl();
	const text = intl.formatMessage({
		id             : 'room.shareMeetMessage',
		defaultMessage : 'To join the conference, click on this link'
	});

	const invitePeople = intl.formatMessage({
		id             : 'room.invitePeople',
		defaultMessage : 'Invite People'
	});

	const invitePeopleMessage = intl.formatMessage({
		id             : 'room.invitePeopleMessage',
		defaultMessage : 'Share this information with the people you want to invite'
	});

	const dataMeet = intl.formatMessage({
		id         				: 'room.dataMeet',
		defaultMessage	: 'Copy meeting access data'
	});

	const copyData = intl.formatMessage({
		id         				: 'room.copyData',
		defaultMessage	: 'Access data copied to clipboard'
	});

	let baseUrl = window.location.href;

	const segmented = baseUrl.split('?meetdescription');

	if (segmented.length > 0)
	{
		baseUrl = segmented[0];
	}

	const url = `${baseUrl}?meetdescription=${ meetDescription}`;

	const [ anchorEl, setAnchorEl ] = React.useState(null);

	const handleClick = (event) =>
	{
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () =>
	{
		setAnchorEl(null);
	};

	const open = Boolean(anchorEl);
	const id = open ? 'simple-popover' : undefined;

	return (
		<Dialog
			className={classes.root}
			open={shareOpen}
			onClose={() => handleCloseShare(false)}
			classes={{
				paper : classes.dialogPaper
			}}
		>
			<DialogTitle id='form-dialog-title'>
				{invitePeople}
			</DialogTitle>
			<DialogContent>
				<DialogContentText>
					{invitePeopleMessage}
					<hr/>
					{baseUrl}
				</DialogContentText>
			</DialogContent>
			<DialogActions style={{ 'padding': '0px' }}>
				<CopyToClipboard
					className={classes.copy}
					text={`${text }: ${ url}`}
				>
					<div>
						<Button
							className={classes.copy}
							variant='contained'
							color='default'
							startIcon={<FileCopyIcon />}
							onClick={handleClick}
						>
							{dataMeet}
						</Button>
						<Popover
							id={id}
							open={open}
							anchorEl={anchorEl}
							onClose={handleClose}
							anchorOrigin={{
								vertical   : 'bottom',
								horizontal : 'center'
							}}
							transformOrigin={{
								vertical   : 'top',
								horizontal : 'center'
							}}
						>
							<Alert severity='success'>
								{copyData}
							</Alert>
						</Popover>
					</div>
				</CopyToClipboard>
			</DialogActions>
		</Dialog>
	);
};

ShareMeet.propTypes =
{
	roomClient       : PropTypes.bool.isRequired,
	shareOpen        : PropTypes.bool.isRequired,
	handleCloseShare : PropTypes.func.isRequired,
	classes          : PropTypes.object.isRequired,
	meetDescription  : PropTypes.string.isRequired
};

const mapStateToProps = (state) =>
	({
		shareOpen       : state.room.shareOpen,
		meetDescription	: state.settings.meetDescription
	});

const mapDispatchToProps = {
	handleCloseShare : roomActions.setShareOpen
};

export default connect(
	mapStateToProps,
	mapDispatchToProps,
	null,
	{
		areStatesEqual : (next, prev) =>
		{
			return (
				prev.settings.meetDescription === next.settings.meetDescription &&
				prev.room.shareOpen === next.room.shareOpen
			);
		}
	}
)(withStyles(styles)(ShareMeet));
